<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

# EduPass frontend conventions

## Components and styling

- Use the app?s shadcn components for buttons, inputs, forms, OTP fields, sidebars, and menus. Reuse installed components and add missing ones through the project?s shadcn configuration.
- Use the shared `.title`, `.heading`, and `.body` classes from `src/index.css` for page titles, subheadings, and body copy. Use Tailwind utilities for spacing, layout, and local variations.
- Use a pointer cursor on enabled buttons. Give mobile controls comfortable tap targets and icon-only controls accessible names.
- Keep authentication screens white with black text, large black pill-shaped primary buttons, and black outlines on social buttons.

## Routes and page files

- Declare React Router routes explicitly in `App.tsx`. Give each destination a named page component in its own `.tsx` file.
- Keep role-specific pages under `src/pages/student`, `src/pages/professor`, and `src/pages/admin`. Put shared pages such as Profile, Settings, and Help / Docs under `src/pages/shared`.
- Keep paths in `src/constants/routes.ts`. Use the explicit `STUDENT_ROUTES`, `PROFESSOR_ROUTES`, and `ADMIN_ROUTES` groups in route declarations and sidebar links.
- Keep one `Legal.tsx` page and store the Terms and Privacy content in `src/constants/legal.ts`. The legal page?s Back button should return users to where they opened it, including the corresponding role?s Settings page.

## Login and sign-up

- Use TanStack Form with Zod for both flows. Connect field errors to shadcn `FieldError`, `data-invalid`, and `aria-invalid`.
- Align the Log in and Sign up links at the bottom of the initial screens. Hide them after the user advances.
- Keep the sign-up steps in this order: email, password with live checks, profile details, and Terms and Privacy agreement. Enable the final button after the user agrees.
- Keep email login in this order: email, CAPTCHA, and OTP. Use the shadcn OTP input and offer password login from the OTP screen.
- Clearly label placeholder behavior for services that are still unconnected.

## Role navigation

- Use the shared shadcn sidebar on desktop. Label the landing page Home and use a house icon. Keep Profile, Settings, and Help / Docs in the bottom menu.
- Keep the brand row compact during collapse and expand. Anchor the logo, fade the wordmark, and align the divider with the desktop header border. The divider spans the inner sidebar when expanded and matches the logo?s width when collapsed.
- On mobile, use a compact floating bottom pill with icons only. Start directly with page content and put overflow destinations in a More menu with larger, labeled tap targets.

## Git commits

- Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Write subjects as `type(scope): summary` and omit the scope when it adds no useful context.
- Use `feat` for new features and `fix` for bug fixes. Use types such as `docs` and `refactor` when they describe the change.
- Group related changes into focused commits. Mark breaking changes with `!` before the colon or a `BREAKING CHANGE:` footer.
- When the user requests commit approval, show the proposed groups and messages before staging or committing.
