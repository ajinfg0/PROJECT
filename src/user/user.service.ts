import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './user dto/create-user.dto';
import { UpdateUserDto } from './user dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) { }

  //Post  
  async create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create(createUserDto); 
    const result = await this.userRepository.save(user);
    if(!result){
      throw new BadRequestException("User already exists");
    }
    return result;
  }
  //Get
  async findAll() {
    const user = await this.userRepository.find();
    if(user.length === 0){
      throw new NotFoundException("User not Found");
    }
    return user;
  }

  //Get by ID
  async findOne(id: number) {
  const user = await this.userRepository.findOneBy({ user_id: id });
  if(!user){
    throw new NotFoundException("User not Found");
  }
  return user;
  }


  //Put
  async update(id: number, data: UpdateUserDto) {
    console.log("UPDATE DATA:", data);
    if (!data || Object.keys(data).length === 0) {
      throw new BadRequestException("Body is empty. Send at least one field to update");
    }
   const result =  await this.userRepository.update(id, data);
   if(result.affected === 0){
    throw new NotFoundException("User not found");
   }  
    return this.findOne(id);
  }

  //Patch
  async partialUpdate(id: number, data: UpdateUserDto) {
    if (!data || Object.keys(data).length === 0) {
      throw new BadRequestException("Update data cannot be empty");
    }
   const result = await this.userRepository.update(id, data);
     if(result.affected === 0){
    throw new NotFoundException("No Update Data");
   }  
    return this.findOne(id);
  }

  //Delete
  async remove(id: number): Promise<{message:string}> {
    const user = await this.userRepository.delete(id);
    if(user.affected === 0){
      throw new NotFoundException("User not found");
    }
    return { message: 'User deleted successfully' };
  }
}