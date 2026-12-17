# @americasm-sdk/tstl-types

## 0.1.0-rc.0

### Minor Changes

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `client/natives` entry with the named game natives, and an empty `server/natives` entry. The natives need the `americasm-compat-fivem` resource at runtime.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the functions that are only available on the client or only on the server.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare only the parts of the Lua 5.4 standard library that AmericasM's sandbox keeps, so using a removed function is a compile error.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the functions that are available on both the client and the server.
