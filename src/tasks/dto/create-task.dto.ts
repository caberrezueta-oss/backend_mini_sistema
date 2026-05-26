import { IsString, IsNotEmpty, IsBoolean, IsOptional, IsInt, IsIn } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  title!: string;

  @IsString()
  @IsIn(['Alta', 'Media', 'Baja'], { message: 'La prioridad debe ser Alta, Media o Baja' })
  priority!: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @IsInt()
  userId!: number;
}