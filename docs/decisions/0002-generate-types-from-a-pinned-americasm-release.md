# Generate types from a pinned AmericasM release

Scripting functions and named natives are generated from the stubs in the AmericasM repository at a pinned tag. Over 2300 signatures are too many to write by hand, and a tag makes the output reproducible and ties it to one AmericasM version.

## Considered options

- The data behind americasm.tech/api: always the latest state, so a run is not reproducible.
- Third-party native databases: they list natives that compat does not install, and their licences are unclear.
