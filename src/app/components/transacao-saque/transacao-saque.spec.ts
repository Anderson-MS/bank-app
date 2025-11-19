import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransacaoSaque } from './transacao-saque';

describe('TransacaoSaque', () => {
  let component: TransacaoSaque;
  let fixture: ComponentFixture<TransacaoSaque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransacaoSaque]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransacaoSaque);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
