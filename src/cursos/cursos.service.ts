import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { Curso } from './entities/curso.entity';

@Injectable()
export class CursosService {
  // Arreglo en memoria como dicta la práctica
  private cursos: Curso[] = [];

  create(createCursoDto: CreateCursoDto) {
    const maxId =
      this.cursos.length > 0 ? Math.max(...this.cursos.map((c) => c.id)) : 0;

    // Cálculo del ID consecutivo
    const newId = maxId + 1;

    // Mapeo explícito para evitar berrinches del compilador
    const nuevoCurso: Curso = {
      id: newId,
      nombre: createCursoDto.nombre,
      duracion: createCursoDto.duracion,
      instructor: createCursoDto.instructor,
      modalidad: createCursoDto.modalidad,
    };

    this.cursos.push(nuevoCurso);
    return nuevoCurso;
  }

  findAll() {
    return this.cursos;
  }

  findOne(id: number) {
    const curso = this.cursos.find((c) => c.id === id);
    if (!curso) {
      throw new NotFoundException(`El curso con ID ${id} no existe.`);
    }
    return curso;
  }

  update(id: number, updateCursoDto: UpdateCursoDto) {
    const index = this.cursos.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(
        `No se puede actualizar. Curso con ID ${id} no encontrado.`,
      );
    }

    this.cursos[index] = { ...this.cursos[index], ...updateCursoDto };
    return this.cursos[index];
  }

  remove(id: number) {
    const index = this.cursos.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(
        `No se puede eliminar. Curso con ID ${id} no encontrado.`,
      );
    }

    const eliminado = this.cursos[index];
    this.cursos.splice(index, 1);
    return eliminado;
  }
}
