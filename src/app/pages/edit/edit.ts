import { CommonModule } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Emotion {
  key: string;
  emoji: string;
  label: string;
}


@Component({
  selector: 'app-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit {
  symbol = signal('BTCUSD');
  direction = signal<'long' | 'short'>('long');
  tradeDate = signal<string>('');
  tradeTime = signal<string>('');
  entryPrice = signal<number | null>(null);
  exitPrice = signal<number | null>(null);
  autoCalculate = signal(true);

  // Simple P&L: exit - entry, sign-flipped for shorts.
  // Swap in your real position-size math once you wire that field in.
  pnl = computed(() => {
    const entry = this.entryPrice();
    const exit = this.exitPrice();
    if (entry == null || exit == null) return 0;
    const diff = exit - entry;
    return this.direction() === 'long' ? diff : -diff;
  });

  setDir(dir: 'long' | 'short') {
    this.direction.set(dir)
  }

  // --- Emotions ---
  emotions: Emotion[] = [
    { key: 'calm', emoji: '😌', label: 'Calm' },
    { key: 'uncertain', emoji: '🤔', label: 'Uncertain' },
    { key: 'frustrated', emoji: '😤', label: 'Frustrated' },
    { key: 'anxious', emoji: '😨', label: 'Anxious' },
    { key: 'greedy', emoji: '🤑', label: 'Greedy' },
  ];
  selectedEmotion = signal<string>('calm');

  selectEmotion(key: string) {
    this.selectedEmotion.set(key);
  }

  // --- Screenshots ---
  beforeImage = signal<string | null>(null);
  afterImage = signal<string | null>(null);

  onImageSelected(event: Event, slot: 'before' | 'after') {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (slot === 'before') this.beforeImage.set(dataUrl);
      else this.afterImage.set(dataUrl);
    };
    reader.readAsDataURL(file);
  }

  // --- Journal notes ---
  entryTradeConditions = signal('');
  whatHappened = signal('');
  feelingsAndPsychology = signal('');

  // --- Tags ---
  tags = signal<string[]>(['Breakout', 'Trend Following']);
  newTagText = signal('');

  addTag() {
    const value = this.newTagText().trim();
    if (!value) return;
    if (!this.tags().includes(value)) {
      this.tags.update((current) => [...current, value]);
    }
    this.newTagText.set('');
  }

  removeTag(tag: string) {
    this.tags.update((current) => current.filter((t) => t !== tag));
  }

  // --- Save / cancel ---
  save() {
    const trade = {
      symbol: this.symbol(),
      direction: this.direction(),
      date: this.tradeDate(),
      time: this.tradeTime(),
      entryPrice: this.entryPrice(),
      exitPrice: this.exitPrice(),
      pnl: this.pnl(),
      emotion: this.selectedEmotion(),
      beforeImage: this.beforeImage(),
      afterImage: this.afterImage(),
      entryTradeConditions: this.entryTradeConditions(),
      whatHappened: this.whatHappened(),
      feelingsAndPsychology: this.feelingsAndPsychology(),
      tags: this.tags(),
    };
    // TODO: wire this up to your Electron IPC / storage service
    console.log('Saving trade', trade);
  }

  cancel() {
    // TODO: navigate back to trade log, e.g. this.router.navigate(['/trades'])
    console.log('Cancelled');
  }
}
