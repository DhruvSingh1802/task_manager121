import { User, IUserDocument } from '../models/User';
import { IUserResponse } from '../types';

export class UserRepository {
  async create(email: string, hashedPassword: string, name: string): Promise<IUserDocument> {
    const user = new User({ email, password: hashedPassword, name });
    return await user.save();
  }

  async findByEmail(email: string): Promise<IUserDocument | null> {
    return await User.findOne({ email });
  }

  async findById(userId: string): Promise<IUserDocument | null> {
    return await User.findById(userId);
  }

  async updateProfile(userId: string, name: string): Promise<IUserDocument | null> {
    return await User.findByIdAndUpdate(userId, { name }, { new: true });
  }

  toUserResponse(user: IUserDocument): IUserResponse {
    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
