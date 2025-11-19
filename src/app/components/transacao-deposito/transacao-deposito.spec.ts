import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransacaoDeposito } from './transacao-deposito';

describe('TransacaoDeposito', () => {
  let component: TransacaoDeposito;
  let fixture: ComponentFixture<TransacaoDeposito>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransacaoDeposito]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransacaoDeposito);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
