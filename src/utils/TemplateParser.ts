type Filter = (value: string) => string;

interface TemplateVariable {
	name: string;
	start: number;
	end: number;
	filters: Filter[] | undefined; // undefined when a filter is invalid
}

const simpleFilters = new Map<string, Filter>([
	["lower", (value) => value.toLowerCase()],
	["upper", (value) => value.toUpperCase()],
	["first", (value) => value.trim().split(/\s+/, 1)[0]],
]);

export function parseTemplate(template: string): TemplateVariable[] {
	// Quoted arguments can contain braces. The second branch also matches
	// malformed placeholders so they can be reported or skipped.
	const placeholder = /{{((?:"[^"]*"|[^{}"]|}(?!}))+|[^{}]+)}}/g;
	const variables: TemplateVariable[] = [];
	let match: RegExpExecArray | null;
	while ((match = placeholder.exec(template)) !== null) {
		const [name, ...filters] = splitOutsideQuotes(match[1], "|");
		variables.push({
			name,
			start: match.index,
			end: placeholder.lastIndex,
			filters: parseFilters(filters),
		});
	}
	return variables;
}

export function renderTemplate(
	template: string,
	values: Record<string, string>,
): string {
	let result = "";
	let end = 0;
	for (const variable of parseTemplate(template)) {
		result += template.slice(end, variable.start);
		end = variable.end;

		if (
			variable.filters &&
			Object.prototype.hasOwnProperty.call(values, variable.name)
		) {
			let value = values[variable.name];
			for (const filter of variable.filters) {
				value = filter(value);
			}
			result += value;
		}
	}
	return result + template.slice(end);
}

function splitOutsideQuotes(text: string, separator: string): string[] {
	const parts: string[] = [];
	let quoted = false;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		if (text[i] === '"') {
			quoted = !quoted;
		} else if (!quoted && text[i] === separator) {
			parts.push(text.slice(start, i).trim());
			start = i + 1;
		}
	}
	parts.push(text.slice(start).trim());
	return parts;
}

function parseFilters(filters: string[]): Filter[] | undefined {
	const parsed: Filter[] = [];
	for (const filter of filters) {
		const transform = simpleFilters.get(filter) ?? parseReplaceFilter(filter);
		if (!transform) return undefined;
		parsed.push(transform);
	}
	return parsed;
}

function parseReplaceFilter(filter: string): Filter | undefined {
	const call = /^replace\s*\((.*)\)$/.exec(filter);
	if (!call) return undefined;

	const args = splitOutsideQuotes(call[1], ",");
	const quotedString = /^"[^"]*"$/;
	if (args.length !== 2 || !args.every((arg) => quotedString.test(arg))) {
		return undefined;
	}

	const search = args[0].slice(1, -1);
	const replacement = args[1].slice(1, -1);
	if (!search) return undefined;
	return (value) => value.split(search).join(replacement);
}
