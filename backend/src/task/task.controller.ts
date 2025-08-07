import {Controller, Get, Post, Put, Delete, Body, Param} from '@nestjs/common';
import { TaskService } from './task.service';
import type { Task } from '@prisma/client';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  async getAllTask() {
    this.taskService.getAllTask();
  }

  @Post()
  async createTask(@Body() data: Task){
    return this.taskService.createTask(data)
  }

  // param id is for extract the number, for example (https//localhost/2) with Param we extract "2"
  @Get(':id')
  async getTaskId(@Param('id') id: string) {
    return this.taskService.getTaskById(Number(id));
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    return this.taskService.deleteTask(Number(id));
  }

  @Put(':id')
  async updateTask(@Param('id') id: string, @Body() data: Task) {
    return this.taskService.updateTask(Number(id), data);
  }
}
