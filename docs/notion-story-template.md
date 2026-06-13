# Notion User Story Template

Use this structure for every story in Notion. Claude reads these fields directly to generate tests.

---

## Story Title
Short, imperative sentence. This becomes the spec file name (slugified).
> Example: "User can log in with email and password"

## Story Slug
Kebab-case version of the title. Used as the spec filename and seed key.
> Example: `user-can-log-in-with-email-and-password`

## URL to Test
The frontend route this story covers (relative path).
> Example: `/login`

## Acceptance Criteria
Bullet list of testable conditions. Each bullet becomes a `test()` block.
> Example:
> - User sees an error if email is missing
> - User sees an error if password is wrong
> - User is redirected to /dashboard on success

## Preconditions (Seed Data)
What must exist in the DB before the test runs.
> Example:
> - A user with email `test@example.com` and password `Test1234!` exists

## Notes
Any edge cases, known issues, or context for the developer/AI.

---

## Example Filled Story

**Title:** User can log in with email and password
**Slug:** `user-can-log-in-with-email-and-password`
**URL:** `/login`

**Acceptance Criteria:**
- Submitting an empty form shows a validation error
- Entering wrong credentials shows "Invalid email or password"
- Valid credentials redirect the user to `/dashboard`

**Preconditions:**
- A user with email `test@example.com` and password `Test1234!` exists in the users collection

**Notes:** Password is stored hashed — seed endpoint handles hashing.
