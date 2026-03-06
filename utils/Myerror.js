class MyError extends Error {
  constructor(message, status, stack) {
    super(message, stack);
    this.status = status;
  }
}
export default MyError;