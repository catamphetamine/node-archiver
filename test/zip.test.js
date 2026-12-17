import { describe, it } from 'mocha'
import { expect } from 'chai'

import { PassThrough } from 'node:stream'

import Archive from '../lib/exports/zip.js'

describe('/zip', () => {
	it('should create a `.zip` archive (`Stream` API)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		archive.add('Abc', 'file.txt')

		const passThroughStream = new PassThrough()
		archive.stream.pipe(passThroughStream)

		expect(aborted).to.equal(false)
	})


	it('should create a `.zip` archive (`Stream` API) (with legacy `write()` method)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		archive.add('Abc', 'file.txt')

		const passThroughStream = new PassThrough()
		archive.stream.pipe(passThroughStream)

		// Deprecated. Legacy `.write()` method.
		archive.write()

		expect(aborted).to.equal(false)
	})

	it('should handle input stream errors (`Stream` API)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		const inputStream = new PassThrough()

		archive.add(inputStream, 'file.txt')

		let emittedError = false
		archive.stream.on('error', (error) => {
			emittedError = true
		})

		inputStream.emit('error', new Error('Test error in the added stream'))

		const passThroughStream = new PassThrough()
		archive.stream.pipe(passThroughStream)

		await new Promise(resolve => setTimeout(resolve, 100))

		expect(emittedError).to.equal(true)
		expect(aborted).to.equal(true)
	})

	it('should handle input stream errors (`Stream` API) (with legacy `write()` method)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		const inputStream = new PassThrough()

		archive.add(inputStream, 'file.txt')

		let emittedError = false
		archive.stream.on('error', (error) => {
			emittedError = true
		})

		inputStream.emit('error', new Error('Test error in the added stream'))

		const passThroughStream = new PassThrough()
		archive.stream.pipe(passThroughStream)

		// Deprecated. Legacy `.write()` method.
		archive.write()

		await new Promise(resolve => setTimeout(resolve, 100))

		expect(emittedError).to.equal(true)
		expect(aborted).to.equal(true)
	})

	it('should create a `.zip` archive (`Promise` API)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		archive.add('Abc', 'file.txt')

		const passThroughStream = new PassThrough()
		archive.stream.pipe(passThroughStream)

		await archive.promise
		expect(archive.size).to.be.a('number')

		expect(aborted).to.equal(false)
	})

	it('should create a `.zip` archive (`Promise` API) (with legacy `write()` method)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		archive.add('Abc', 'file.txt')

		const passThroughStream = new PassThrough()
		archive.stream.pipe(passThroughStream)

		// Deprecated. Legacy write method.
		archive.write()

		await archive.promise
		expect(archive.size).to.be.a('number')

		expect(aborted).to.equal(false)
	})

	it('should handle input stream errors (`Promise` API)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		const inputStream = new PassThrough()

		archive.add(inputStream, 'file.txt')

		const promise = archive.promise

		inputStream.emit('error', new Error('Test error in the added stream'))

		const passThroughStream = new PassThrough()

		archive.stream.pipe(passThroughStream)

		let errored = false
		try {
			await promise
		} catch (error) {
			errored = true
		}

		expect(errored).to.equal(true)
		expect(aborted).to.equal(true)
	})

	it('should handle input stream errors (`Promise` API) (with legacy `write()` method)', async () => {
		const archive = new Archive()

		let aborted = false
		archive.onAbort(() => {
			aborted = true
		})

		const inputStream = new PassThrough()

		archive.add(inputStream, 'file.txt')

		const promise = archive.promise

		inputStream.emit('error', new Error('Test error in the added stream'))

		const passThroughStream = new PassThrough()

		archive.stream.pipe(passThroughStream)

		// Deprecated. Legacy write method.
		archive.write()

		let errored = false
		try {
			await promise
		} catch (error) {
			errored = true
		}

		expect(errored).to.equal(true)
		expect(aborted).to.equal(true)
	})
})