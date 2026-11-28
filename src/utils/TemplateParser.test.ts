import { parseTemplate, renderTemplate } from "./TemplateParser";

describe("TemplateParser", () => {
	test("finds variables with and without filters", () => {
		const variables = parseTemplate(
			"{{title | lower}} by {{author}} ({{year}})",
		);
		expect(variables.map(({ name }) => name)).toEqual([
			"title",
			"author",
			"year",
		]);
	});

	test("replaces variables without interpreting the replacement text", () => {
		expect(renderTemplate("Book: {{title}}!", { title: "The $& Book" })).toBe(
			"Book: The $& Book!",
		);
	});

	test("chains filters left to right", () => {
		expect(
			renderTemplate(
				'{{title | first | lower | replace("hobbit", "dragon") | upper}}',
				{ title: "  HOBBIT\tHOLE" },
			),
		).toBe("DRAGON");
	});

	test("keeps pipes, commas and braces inside quoted arguments", () => {
		expect(
			renderTemplate('{{title | replace("|,}}", ", | ")}}', {
				title: "a|,}}b|,}}c",
			}),
		).toBe("a, | b, | c");
	});

	test("keeps spaces and empty replacements in arguments", () => {
		expect(
			renderTemplate('{{title | replace( "The ", "" )}}', {
				title: "The Hobbit",
			}),
		).toBe("Hobbit");
	});

	test.each([
		"unknown",
		'lower("a")',
		'replace("a")',
		'replace("a" "b")',
		'replace("a", b)',
		'replace("a", "b", "c")',
		'replace("", "-")',
		'replace("a", "b)',
		'replace("a", "b"',
	])("marks invalid filters and skips their placeholder: %s", (filter) => {
		const template = `{{title | ${filter}}} {{author | upper}}`;
		expect(parseTemplate(template)[0].filters).toBeUndefined();
		expect(renderTemplate(template, { title: "a", author: "Le Guin" })).toBe(
			" LE GUIN",
		);
	});

	test("renders unknown variables as empty", () => {
		expect(
			renderTemplate("[{{missing}}] {{constructor}} {{toString | lower}}", {}),
		).toBe("[]  ");
	});
});
