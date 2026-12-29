import { defaultBaseOptions } from './defaultOptions.js'
import type { ProgressBar } from './interfaces.js'

const width = 10
const markers = 'xyz'

/** Render values as consecutive shares of one whole, in argument order. */
export function stackBar(): ProgressBar {
	const { leftBracketMarker, rightBracketMarker, incompleteMarker } = defaultBaseOptions.bar

	return {
		render(...values) {
			let bar = ''
			let total = 0
			const labels: string[] = []
			for (const [index, value] of values.entries()) {
				if (value === undefined || !Number.isFinite(value)) {
					labels.push('---')
					continue
				}

				// Round cumulative boundaries so fractional cells carry over to the next segment.
				total = Math.min(1, total + Math.max(0, value))
				bar = bar.padEnd(Math.round(total * width), markers[index % markers.length])
				labels.push(`${(value * 100).toFixed(0)}%`)
			}

			const body = bar.padEnd(width, incompleteMarker)
			return [`${leftBracketMarker}${body}${rightBracketMarker}`, ...labels].join(' ')
		}
	}
}
