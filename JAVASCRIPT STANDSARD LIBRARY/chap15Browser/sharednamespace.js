// With modules, the constants, variables, functions, and classes defined
// at the top level (i.e., outside of any function or class definition) of the
// module are private to the module unless they are explicitly exported, in
// which case, they can be selectively imported by other modules. (Note
// that this property of modules is honored by code-bundling tools as
// well.)
// With non-module scripts, however, the situation is completely
// different. If the top-level code in a script defines a constant, variable,
// function, or class, that declaration will be visible to all other scripts in
// the same document. If one script defines a function f() and another
// script defines a class c, then a third script can invoke the function and
// instantiate the class without having to take any action to import them.
// So if you are not using modules, the independent scripts in your
// document share a single namespace and behave as if they are all part of
// a single larger script. This can be convenient for small programs, but
// the need to avoid naming conflicts can become problematic for larger
// programs, especially when some of the scripts are third-party libraries.
// There are some historical quirks with how this shared namespace
// works. var and function declarations at the top level create
//properties in the shared global object. If one script defines a top-level
// function f(), then another script in the same document can invoke that
// function as f() or as window.f(). On the other hand, the ES6
// declarations const, let, and class, when used at the top level, do
// not create properties in the global object. They are still defined in a
// shared namespace, however: if one script defines a class C, other
// scripts will be able to create instances of that class with new C(), but
// not with new window.C().
// To summarize: in modules, top-level declarations are scoped to the
// module and can be explicitly exported. In nonmodule scripts, however,
// top-level declarations are scoped to the containing document, and the
// declarations are shared by all scripts in the document. Older var and
// function declarations are shared via properties of the global object.
// Newer const, let, and class declarations are also shared and have
// the same document scope, but they do not exist as properties of any
// object that JavaScript code has access to