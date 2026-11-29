export class RegistrationUtils {
  static randomizeEmail() {
    return `user${Date.now() + Math.floor(Math.random() * 1000)}@example.com`;
  }
}