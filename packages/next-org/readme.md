# Next.js + org-mode

Use [orgx](https://github.com/orgapp/orgajs/tree/main/packages/orgx) with [Next.js](https://github.com/vercel/next.js).

## Installation

```bash
npm install @next/org @orgajs/loader @orgajs/react
```

or

```bash
yarn add @next/org @orgajs/loader @orgajs/react
```

or

```bash
pnpm add @next/org @orgajs/loader @orgajs/react
```

## Usage

Create a `next.config.js` in your project:

```js
const withOrg = require('@next/org')()

module.exports = withOrg({
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'org'],
})
```

By default, `@next/org` will only match and compile Org files with the `.org` extension.

You can pass Org loader options:

```js
const withOrg = require('@next/org')({
  options: {
    jsxRuntime: 'automatic',
  },
})

module.exports = withOrg()
```

## Components

Create an `org-components.js` file at your project root to provide global Org components:

```js
export function useOrgComponents() {
  return {
    h1: (props) => <h1 style={{ color: 'tomato' }} {...props} />,
  }
}
```
