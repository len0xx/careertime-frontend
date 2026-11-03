<script lang="ts">
  type CreatedUser = {
    id: number;
    email: string;
    created_at: string;
  };

  let email = $state('');
  let submitting = $state(false);
  let errorMessage = $state('');
  let createdUser = $state<CreatedUser | null>(null);

  async function createUser(event: SubmitEvent) {
    event.preventDefault();

    if (submitting) return;

    submitting = true;
    errorMessage = '';
    createdUser = null;

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim()
        })
      });

      // The proxy may return plain text when the backend is unavailable.
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        errorMessage =
          payload?.error ??
          `Could not create user (HTTP ${response.status}).`;
        return;
      }

      if (!payload?.user) {
        errorMessage = 'The backend returned an unexpected response.';
        return;
      }

      createdUser = payload.user;
      email = '';
    } catch {
      errorMessage = 'Could not reach the server. Please try again.';
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>Create user | Development</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main>
  <section class="card" aria-labelledby="page-title">
    <a class="back" href="/">← Homepage</a>

    <h1 id="page-title">Create a user</h1>

    <p class="description">
      Development form: creates a user record through the Go API.
      It does not create a login account.
    </p>

    <form onsubmit={createUser} aria-busy={submitting}>
      <label for="email">Email address</label>

      <input
        id="email"
        name="email"
        type="email"
        autocomplete="email"
        placeholder="alice@example.com"
        maxlength="254"
        required
        disabled={submitting}
        bind:value={email}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? 'Creating…' : 'Create user'}
      </button>
    </form>

    {#if errorMessage}
      <p class="error" role="alert">{errorMessage}</p>
    {/if}

    <div aria-live="polite">
      {#if createdUser}
        <section class="success">
          <h2>User created</h2>

          <dl>
            <dt>ID</dt>
            <dd>{createdUser.id}</dd>

            <dt>Email</dt>
            <dd>{createdUser.email}</dd>

            <dt>Created</dt>
            <dd>{createdUser.created_at}</dd>
          </dl>
        </section>
      {/if}
    </div>
  </section>
</main>

<style>
  main {
    min-height: 100vh;
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding: 1.5rem;
  }

  .card {
    width: 100%;
    max-width: 32rem;
    padding: 2rem;
    border: 1px solid #374151;
    border-radius: 1rem;
    background: #1f2937;
  }

  .back {
    color: #93c5fd;
  }

  h1 {
    margin: 1.5rem 0 0.75rem;
    font-size: 2rem;
  }

  .description {
    color: #d1d5db;
    line-height: 1.6;
  }

  form {
    display: grid;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  input,
  button {
    width: 100%;
    padding: 0.85rem 1rem;
    border-radius: 0.5rem;
    font: inherit;
  }

  input {
    border: 1px solid #6b7280;
    background: #111827;
    color: #f9fafb;
  }

  button {
    margin-top: 0.5rem;
    border: 0;
    background: #2563eb;
    color: white;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  input:focus-visible,
  button:focus-visible,
  a:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
  }

  .error {
    color: #fca5a5;
    line-height: 1.5;
  }

  .success {
    margin-top: 1.5rem;
    padding: 1rem;
    border: 1px solid #047857;
    border-radius: 0.5rem;
    background: #064e3b;
  }

  h2 {
    margin-top: 0;
    font-size: 1.15rem;
  }

  dl {
    display: grid;
    gap: 0.5rem;
    margin-bottom: 0;
  }

  dt {
    font-weight: 600;
  }

  dd {
    margin: 0 0 0.5rem;
    overflow-wrap: anywhere;
  }
</style>

