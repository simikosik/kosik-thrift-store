import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should render the thrift homepage with eight product placeholders', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Thrift');
    expect(compiled.querySelector('input[type="search"]')).toBeTruthy();
    expect(compiled.querySelectorAll('.product-image')).toHaveLength(8);
    expect(compiled.textContent).toContain('Product 1');
    expect(compiled.textContent).toContain('Product 8');
  });
});
