import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const sourceRoot = path.resolve("src");
const layers = ["shared", "entities", "features", "widgets", "_pages", "_app"];
const unrestrictedLayers = new Set(["shared", "_app"]);
const violations = [];

function files(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory()
      ? files(file)
      : /\.tsx?$/.test(file)
        ? [file]
        : [];
  });
}

function inspectImport(file, specifier) {
  const target = specifier.startsWith("@/")
    ? path.resolve(sourceRoot, specifier.slice(2))
    : specifier.startsWith(".")
      ? path.resolve(path.dirname(file), specifier)
      : null;
  if (!target) return;
  const from = path.relative(sourceRoot, file).split(path.sep);
  const to = path.relative(sourceRoot, target).split(path.sep);
  const sourceLayer = layers.indexOf(from[0]);
  const targetLayer = layers.indexOf(to[0]);
  const location = path.relative(process.cwd(), file);
  if (sourceLayer < 0 || targetLayer < 0) {
    violations.push(`${location}: Unknown FSD layer in ${specifier}`);
    return;
  }
  if (targetLayer > sourceLayer)
    violations.push(`${location}: Upward dependency on ${specifier}`);
  const sameSlice =
    from[0] === to[0] && (unrestrictedLayers.has(from[0]) || from[1] === to[1]);
  if (sourceLayer === targetLayer && !sameSlice)
    violations.push(`${location}: Cross-slice dependency on ${specifier}`);
  if (!sameSlice && !unrestrictedLayers.has(to[0]) && to.length > 2)
    violations.push(`${location}: Import the public API of ${specifier}`);
}

const sourceFiles = files(sourceRoot);
for (const file of sourceFiles) {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  function visit(node) {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    )
      inspectImport(file, node.moduleSpecifier.text);
    if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteral(node.argument.literal)
    )
      inspectImport(file, node.argument.literal.text);
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      inspectImport(file, node.arguments[0].text);
    ts.forEachChild(node, visit);
  }
  visit(source);
}

if (violations.length) {
  process.stderr.write(violations.join("\n") + "\n");
  process.exitCode = 1;
} else
  process.stdout.write(
    `FSD imports are valid in ${sourceFiles.length} source files.\n`,
  );
