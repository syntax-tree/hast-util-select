/**
 * @import {AstSelector} from 'css-selector-parser'
 */

import {createParser, traverse} from 'css-selector-parser'

const cssSelectorParse = createParser({
  syntax: {baseSyntax: 'selectors-4', namespace: false}
})

/**
 * Parse a selector.
 *
 * @param {string} selector
 *   Selector to parse.
 * @returns {AstSelector}
 *   Parsed selector.
 */
export function parse(selector) {
  if (typeof selector !== 'string') {
    throw new TypeError('Expected `string` as selector, not `' + selector + '`')
  }

  const tree = cssSelectorParse(selector)

  // Pseudos are case-insensitive.
  traverse(tree, function (node) {
    if (node.type === 'PseudoClass') node.name = node.name.toLowerCase()
  })

  return tree
}
