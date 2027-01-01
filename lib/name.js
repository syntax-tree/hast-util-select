/**
 * @import {AstTagName} from 'css-selector-parser'
 * @import {Element} from 'hast'
 * @import {Schema} from 'property-information'
 */

/**
 * Check whether an element has a tag name.
 *
 * @param {AstTagName} query
 *   AST rule (with `tag`).
 * @param {Element} element
 *   Element.
 * @param {Schema} schema
 *   Schema of element.
 * @returns {boolean}
 *   Whether `element` matches `query`.
 */
export function name(query, element, schema) {
  // HTML is insensitive.
  return schema.space === 'html'
    ? query.name.toLowerCase() === element.tagName.toLowerCase()
    : query.name === element.tagName
}
