
export class Robot {
  x: number;
  y: number;
  direction: string;

  constructor(x: number, y: number, direction: string) {
    this.x = x;
    this.y = y;
    this.direction = direction;
  }

  turnLeft() {
    const directions = ["N", "W", "S", "E"];
    const currentIndex = directions.indexOf(this.direction);
    const nextIndex = (currentIndex + 1) % 4;
    this.direction = directions[nextIndex];
  }
}
