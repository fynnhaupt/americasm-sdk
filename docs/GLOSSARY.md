# Glossary

**Side**:
Where a script runs: client, server, or shared (both).

**Entry**:
One import path of this package that a consumer lists in `types`, such as `client/lua`.
_Avoid_: entry point, route

**Scripting function**:
A global function that AmericasM itself gives to every resource on its side.
_Avoid_: binding

**Named native**:
A game function callable by name. Exists only on clients, and only with compat.
_Avoid_: game native

**Compat**:
The AmericasM resource `americasm-compat-fivem`, which adds FiveM-style globals to the resources that import it.

**Shim**:
A global that compat implements itself, as opposed to a named native.
