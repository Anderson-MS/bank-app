import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransacaoTransferencia } from './transacao-transferencia';

describe('TransacaoTransferencia', () => {
  let component: TransacaoTransferencia;
  let fixture: ComponentFixture<TransacaoTransferencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransacaoTransferencia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransacaoTransferencia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
