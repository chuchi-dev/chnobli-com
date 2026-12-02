// puts the rendered fields into their <!--ssr-field--> slots of index.html,
// used by the build and the dev server
export function fill(html, fields) {
	for (const field in fields) {
		html = html.replace(`<!--ssr-${field}-->`, fields[field]);
	}
	return html;
}
