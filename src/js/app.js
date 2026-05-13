export class ErrorRepository {
  constructor() {
    this.map = new Map();

    this.map.set(404, "Not found");
    this.map.set(500, "Internal server error");
    this.map.set(403, "Forbidden");
  }

  translate(code) {
    if (this.map.has(code)) {
      return this.map.get(code);
    } else {
      return "Unknown error";
    }
  }
}