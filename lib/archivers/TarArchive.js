import Archiver from "../Archiver.js";

export default class TarArchive extends Archiver {
  constructor(options) {
    super(options);
    throw new Error('TarArchive is supported in "archiver-node" package')
  }
}