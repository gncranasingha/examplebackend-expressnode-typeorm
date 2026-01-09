
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import * as jwt from "jsonwebtoken";

export class UserService {
  private userRepository = AppDataSource.getRepository(User);

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.find();
  }

  async getUserById(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
    await this.userRepository.update(id, userData);
    return this.userRepository.findOneBy({ id });
  }

  async deleteUser(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }

  async login(email: string, password: string): Promise<{ user: User; token: string } | null> {
    const user = await this.userRepository.findOneBy({ email });
    
    if (!user) {
      return null;
    }

    const isValidPassword = await user.comparePassword(password);
    
    if (!isValidPassword) {
      return null;
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "1h" }
    );

    return { user, token };
  }
}
