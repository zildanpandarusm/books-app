import { AvailablePipe } from './available-pipe';

describe('AvailablePipe', () => {
  let pipe: AvailablePipe;

  beforeEach(() => {
    pipe = new AvailablePipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return "Tersedia" when value is true', () => {
    const result = pipe.transform(true);
    expect(result).toBe('Tersedia');
  });

  it('should return "Tidak tersedia" when value is false', () => {
    const result = pipe.transform(false);
    expect(result).toBe('Tidak tersedia');
  });

  it('create an instance', () => {
    const pipe = new AvailablePipe();
    expect(pipe).toBeTruthy();
  });
});
