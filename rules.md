# rules.md

## Coding Standards
- Use clear, descriptive variable and function names.
- All functions and classes must have docstrings or JSDoc comments.
- Write modular, reusable code.
- Handle errors gracefully with structured error handling.

## Testing
- All new code must include unit tests.
- Integration tests required for API endpoints and real-time features.
- Aim for 90%+ code coverage.
- Run tests in CI and before merging.

## Documentation
- Update documentation with every major code change.
- Document all APIs, data models, and major components.
- Maintain a 'README.md' with setup and usage instructions. Update documentation with every major code change.

## Workflow
- Use semantic commit messages (e.g., feat:, fix:, chore:).
- Confirm before file operations that may overwrite or delete files.
- All features and bugs must be tracked in `todo.md`.
- All new changes made with each major change, including any new models, endpoints, or libraries added should be reflected in the 'spec.md'.
- Review and approve all code changes before merging.
- Maintain a `CHANGELOG.md` in the project root. Update it after every significant change, feature, or bugfix, following the format: date, summary, and related task/issue.
- Maintain a `.claudeignore` file in the project root. Update it whenever new files or directories should be excluded from Claude Code’s context (e.g., build artifacts, large data files, deprecated code, or sensitive configs). Use patterns similar to `.gitignore` and add section comments for clarity.
- **Run code linting and formatting tools (e.g., Prettier, Black, ESLint) before every commit to ensure code style consistency across the project.**

## Security & Best Practices
- Sanitize all user input.
- Store secrets and credentials securely (never in code).
- Use HTTPS for all network communication.
- Follow OWASP top 10 guidelines where applicable.