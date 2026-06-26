import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalestrantesPage } from './palestrantes-page';

describe('PalestrantesPage', () => {
  let component: PalestrantesPage;
  let fixture: ComponentFixture<PalestrantesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalestrantesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(PalestrantesPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
