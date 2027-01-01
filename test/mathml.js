import assert from 'node:assert/strict'
import test from 'node:test'
import {h, m, s} from 'hastscript'
import {matches, select} from 'hast-util-select'

test('mathml', async function (t) {
  await t.test('should match mathml', async function () {
    assert.deepEqual(
      select(
        '[mathvariant]',
        h('p', [m('math', [m('mi', {mathVariant: 'normal'})])])
      ),
      m('mi', {mathVariant: 'normal'})
    )
  })

  await t.test('should match mathml w/ an explicit space', async function () {
    assert.ok(
      matches('[mathvariant]', m('mi', {mathVariant: 'normal'}), 'mathml')
    )
  })

  await t.test('should match attribute names in the tree', async function () {
    assert.deepEqual(
      select(
        '[mathvariant=normal]',
        h('math', [h('mi', {mathvariant: 'normal'})])
      ),
      h('mi', {mathvariant: 'normal'})
    )
  })

  await t.test('should match html in mathml', async function () {
    assert.deepEqual(
      select('[colspan]', m('math', [m('mtext', [h('td', {colSpan: 2})])])),
      h('td', {colSpan: 2})
    )
  })

  await t.test(
    'should match html in mathml (`annotation-xml`)',
    async function () {
      assert.deepEqual(
        select(
          '[colspan]',
          m('math', [
            m('annotation-xml', {encoding: 'text/html'}, [
              h('td', {colSpan: 2})
            ])
          ])
        ),
        h('td', {colSpan: 2})
      )
    }
  )

  await t.test('should match html in mathml (`:has`)', async function () {
    assert.ok(
      matches(
        'mtext:has([colspan])',
        m('mtext', [h('td', {colSpan: 2})]),
        'mathml'
      )
    )
  })

  await t.test('should match svg in mathml', async function () {
    assert.deepEqual(
      select(
        '[writing-mode]',
        m('math', [
          m('annotation-xml', [s('svg', [s('text', {writingMode: 'lr-tb'})])])
        ])
      ),
      s('text', {writingMode: 'lr-tb'})
    )
  })

  await t.test('should match html in svg', async function () {
    assert.deepEqual(
      select(
        '[colspan]',
        s('svg', [s('foreignObject', [h('td', {colSpan: 2})])])
      ),
      h('td', {colSpan: 2})
    )
  })

  await t.test('should match `:root`', async function () {
    assert.ok(matches(':root', m('math'), 'mathml'))
  })
})
