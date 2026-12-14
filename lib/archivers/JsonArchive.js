import Archiver from "../Archiver.js";

export default class JsonArchive extends Archiver {
  constructor(options) {
    super(options);
    throw new Error('JsonArchive is supported in "archiver-node" package')
  }
}