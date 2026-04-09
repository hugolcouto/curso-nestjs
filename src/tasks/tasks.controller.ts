import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import type { Task } from './task.model';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  /**
   * Create a new task.
   * @param createTaskDto Data required to create a task.
   * @returns The created task.
   */
  createTask(@Body() createTaskDto: CreateTaskDto): Task {
    return this.tasksService.createTask(createTaskDto);
  }

  @Get()
  /**
   * Retrieve all tasks or filter them based on query parameters.
   * @param filterDto Optional filters for tasks.
   * @returns Array of tasks, filtered or all.
   */
  getTasks(@Query() filterDto: GetTasksFilterDto): Task[] {
    if (Object.keys(filterDto).length) {
      return this.tasksService.getTasksWithFilter(filterDto);
    }
    return this.tasksService.getAllTasks();
  }

  @Get('/:id')
  /**
   * Retrieve a specific task by its ID.
   * @param id The task ID from the URL parameter.
   * @returns The task with the specified ID.
   */
  getTaskById(@Param('id') id: string): Task {
    return this.tasksService.getTaskById(id);
  }

  @Put('/:id/status')
  /**
   * Update the status of a specific task.
   * @param id The task ID from the URL parameter.
   * @param updateTaskStatusDto DTO containing the new status.
   * @returns The updated task.
   */
  updateTaskStatus(
    @Param('id') id: string,
    @Body() updateTaskStatusDto: UpdateTaskStatusDto,
  ) {
    const { status } = updateTaskStatusDto;
    return this.tasksService.updateTaskStatus(id, status);
  }

  @Delete('/:id')
  /**
   * Delete a task by its ID.
   * @param id The task ID from the URL parameter.
   * @returns Object containing HTTP status and confirmation message.
   */
  deleteTaskById(@Param('id') id: string): {
    status: HttpStatus;
    message: string;
  } {
    return this.tasksService.deleteTaskById(id);
  }
}
