import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/userRepository';
import { IUserResponse, IJwtPayload } from '../types';

const JWT_SECRET =
  process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

/**
 * Authentication Service - Handles authentication business logic
 */
export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Register a new user
   * @throws Error if user already exists or validation fails
   */
  async register(
    email: string,
    password: string,
    name: string
  ): Promise<{ user: IUserResponse; token: string }> {
    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await this.userRepository.create(email, hashedPassword, name);

    // Generate JWT token
    const token = this.generateToken({
      userId: user._id.toString(),
      email: user.email,
    });

    return {
      user: this.userRepository.toUserResponse(user),
      token,
    };
  }

  /**
   * Login user
   * @throws Error if credentials are invalid
   */
  async login(
    email: string,
    password: string
  ): Promise<{ user: IUserResponse; token: string }> {
    // Find user
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Generate JWT token
    const token = this.generateToken({
      userId: user._id.toString(),
      email: user.email,
    });

    return {
      user: this.userRepository.toUserResponse(user),
      token,
    };
  }

  /**
   * Get user profile
   * @throws Error if user not found
   */
  async getProfile(userId: string): Promise<IUserResponse> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return this.userRepository.toUserResponse(user);
  }

  /**
   * Update user profile
   * @throws Error if user not found
   */
  async updateProfile(userId: string, name: string): Promise<IUserResponse> {
    const user = await this.userRepository.updateProfile(userId, name);
    if (!user) {
      throw new Error('User not found');
    }
    return this.userRepository.toUserResponse(user);
  }

  /**
   * Generate JWT token
   */
  private generateToken(payload: IJwtPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  }

  /**
   * Verify JWT token
   * @throws Error if token is invalid
   */
  verifyToken(token: string): IJwtPayload {
    try {
      return jwt.verify(token, JWT_SECRET) as IJwtPayload;
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}
export {};