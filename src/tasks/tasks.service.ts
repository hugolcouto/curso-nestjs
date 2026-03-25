import { HttpStatus, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateTaskDto } from './dto/create-task.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { Task, TaskStatus } from './task.model';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  public getAllTasks(): Task[] {
    return this.tasks;
  }

  public createTask(createTaskDto: CreateTaskDto): Task {
    const { title, description } = createTaskDto;

    const task: Task = {
      id: randomUUID(),
      title,
      description,
      status: TaskStatus.OPEN,
    };

    this.tasks.push(task);

    return task;
  }

  getTaskById(id: string): Task {
    return this.tasks.find((task) => task.id === id)!;
  }

  deleteTaskById(id: string): { status: HttpStatus; message: string } {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    return {
      status: HttpStatus.NO_CONTENT,
      message: `Task ${id} deletado com sucesso`,
    };
  }

  updateTaskStatus(
    id: string,
    status: TaskStatus,
  ): { status: HttpStatus; task: Task } {
    const taskToBeUpdated: Task = this.getTaskById(id);
    taskToBeUpdated.status = status;

    return {
      status: HttpStatus.OK,
      task: taskToBeUpdated,
    };
  }

  getTasksWithFilter(filterDto: GetTasksFilterDto): Task[] {
    const { status, search } = filterDto;

    let tasks = this.getAllTasks();

    if (status) tasks = tasks.filter((task) => task.status === status);

    if (search) {
      tasks = tasks.filter((task) => {
        if (task.title.includes(search) || task.description.includes(search)) {
          return true;
        }
        return false;
      });

      return tasks;
    }

    return tasks;
  }
}
