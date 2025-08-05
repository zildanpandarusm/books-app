import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'available',
  standalone: false,
})
export class AvailablePipe implements PipeTransform {
  transform(value: boolean): string {
    return value ? 'Tersedia' : 'Tidak tersedia';
  }
}
