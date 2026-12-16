# Keep compat types in their own entries

Compat globals exist only in resources that import compat, so they live in separate `/lua/compat` entries. The `/lua` entries then offer only what every resource can call, at the cost of three more public entries to maintain.
