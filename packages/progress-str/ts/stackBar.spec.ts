import { assertRendering } from './asserts.js'
import { stackBar } from './index.js'

test('stack segments in input order and label each share', () => {
	const bar = stackBar()
	assertRendering(bar.render(0.2, 0.3), '[xxyyy-----] 20% 30%', 20)
	assertRendering(bar.render(0.3, 0.2), '[xxxyy-----] 30% 20%', 20)
})

test('round cumulative boundaries so thirds fill the entire bar', () => {
	assertRendering(stackBar().render(1 / 3, 1 / 3, 1 / 3), '[xxxyyyyzzz] 33% 33% 33%', 24)
})

test('clip segments at the end of the bar without changing the labels', () => {
	assertRendering(stackBar().render(0.8, 0.4), '[xxxxxxxxyy] 80% 40%', 20)
})

test('skip unknown and zero shares without shifting the other markers', () => {
	const bar = stackBar()
	assertRendering(bar.render(), '[----------]', 12)
	assertRendering(bar.render(undefined, 0, 0.3), '[zzz-------] --- 0% 30%', 23)
	assertRendering(bar.render(Number.NaN, -0.1, 0.2, 0.1), '[zzx-------] --- -10% 20% 10%', 29)
})
