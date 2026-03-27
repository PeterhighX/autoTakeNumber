<script setup>
import { ref, computed } from "vue";
import { main, randomInt } from "./queue.js";

const assetBase = import.meta.env.BASE_URL;
const logoSrc = `${assetBase}${encodeURIComponent("过山车标题.png")}`;
const heroSrc = `${assetBase}${encodeURIComponent("水獭游乐园.png")}`;

const PREFIX = "A";
const DIGIT = 3;

const guestCount = ref(1);
const queueCountText = ref("—");
const finalNumberText = ref("—");
const hasTaken = ref(false);

const ticket = ref(null);

const takeDisabled = computed(() => hasTaken.value);
const guestMin = 1;
const guestMax = 4;

const minusDisabled = computed(() => guestCount.value <= guestMin);
const plusDisabled = computed(() => guestCount.value >= guestMax);

function clampGuest(n) {
  return Math.min(guestMax, Math.max(guestMin, n));
}

function changeGuest(delta) {
  guestCount.value = clampGuest(guestCount.value + delta);
}

function onTakeNumber() {
  if (hasTaken.value) return;

  const result = main({ number_prefix: PREFIX, number_digit: DIGIT });
  ticket.value = {
    wait_count: result.wait_count,
    last_no: result.last_no,
    final_number: result.final_number,
  };
  queueCountText.value = String(result.queue_count);
  finalNumberText.value = result.final_number;
  hasTaken.value = true;
}

function onRefresh() {
  if (!ticket.value) return;

  const dec = randomInt(1, 3);
  ticket.value.wait_count = Math.max(0, ticket.value.wait_count - dec);
  queueCountText.value = String(ticket.value.wait_count + 1);
}

function onHeroError(e) {
  e.target.style.display = "none";
}

function onLogoError(e) {
  e.target.style.visibility = "hidden";
}
</script>

<template>
  <div class="app">
    <header class="nav-bar">
      <h1 class="nav-bar__title">取号</h1>
    </header>

    <section class="info-row" aria-label="排队信息">
      <div class="info-row__brand">
        <img
          class="brand-img"
          :src="logoSrc"
          alt="趣味过山车"
          width="80"
          height="64"
          decoding="async"
          @error="onLogoError"
        />
      </div>
      <div class="info-row__cell">
        <div class="info-row__label">当前排队人数</div>
        <div class="info-row__value">{{ queueCountText }}</div>
      </div>
      <div class="info-row__cell">
        <div class="info-row__label">您的序号</div>
        <div class="info-row__value">{{ finalNumberText }}</div>
      </div>
    </section>

    <section class="hero" aria-hidden="true">
      <div class="hero__frame">
        <img
          class="hero__img"
          :src="heroSrc"
          alt=""
          width="362"
          height="464"
          decoding="async"
          @error="onHeroError"
        />
        <div class="hero__fallback" />
      </div>
    </section>

    <section class="controls">
      <label class="controls__label" for="guest-display">请输入游客数量（1–4 人）</label>
      <div class="stepper" role="group" aria-label="游客数量">
        <button
          type="button"
          class="stepper__btn"
          aria-label="减少人数"
          :disabled="minusDisabled"
          @click="changeGuest(-1)"
        >
          −
        </button>
        <span id="guest-display" class="stepper__value" aria-live="polite">{{ guestCount }}</span>
        <button
          type="button"
          class="stepper__btn"
          aria-label="增加人数"
          :disabled="plusDisabled"
          @click="changeGuest(1)"
        >
          +
        </button>
      </div>

      <div class="actions">
        <button
          type="button"
          class="btn btn--primary"
          :disabled="takeDisabled"
          @click="onTakeNumber"
        >
          点击取号
        </button>
        <button type="button" class="btn btn--refresh" title="刷新排队" @click="onRefresh">
          <span class="btn--refresh__icon" aria-hidden="true">↻</span>
          刷新
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.app {
  width: 393px;
  max-width: 100%;
  min-height: max(852px, 100dvh);
  margin: 0 auto;
  padding: 0 16px 28px;
  padding-bottom: max(28px, env(safe-area-inset-bottom));
  box-sizing: border-box;
  background: #f5f5f7;
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 0 8px;
}

.nav-bar__title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  text-align: center;
}

.info-row {
  display: grid;
  grid-template-columns: auto 1fr 1fr;
  gap: 10px;
  align-items: center;
  margin-top: 8px;
}

.brand-img {
  display: block;
  width: 80px;
  height: 64px;
  object-fit: contain;
  border-radius: 8px;
}

.info-row__cell {
  text-align: center;
  min-width: 0;
}

.info-row__label {
  font-size: 12px;
  color: #666;
  margin-bottom: 6px;
}

.info-row__value {
  font-size: 18px;
  font-weight: 700;
  color: #111;
  word-break: break-all;
}

.hero {
  margin-top: 16px;
}

.hero__frame {
  position: relative;
  width: 362px;
  max-width: 100%;
  aspect-ratio: 362 / 464;
  height: auto;
  margin-left: auto;
  margin-right: auto;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg, #87ceeb 0%, #b8e0ff 40%, #ffe4c4 100%);
}

.hero__img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__fallback {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: radial-gradient(
      circle at 30% 20%,
      rgba(255, 255, 255, 0.5),
      transparent 45%
    ),
    linear-gradient(165deg, #6ec6ff, #ffd6a8);
}

.controls {
  margin-top: 24px;
  padding: 20px 16px 0;
  background: #fafafa;
  border-radius: 16px 16px 0 0;
}

.controls__label {
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 12px;
}

.stepper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  background: #eee;
  border-radius: 12px;
  overflow: hidden;
  max-width: 280px;
  margin: 0 auto 20px;
}

.stepper__btn {
  width: 48px;
  height: 48px;
  font-size: 22px;
  color: #333;
  background: #e8e8e8;
}

.stepper__btn:active:not(:disabled) {
  background: #ddd;
}

.stepper__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.stepper__value {
  flex: 1;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  background: #f0f0f0;
  line-height: 48px;
}

.actions {
  display: flex;
  gap: 12px;
  align-items: stretch;
}

.btn {
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
}

.btn--primary {
  flex: 1;
  min-height: 52px;
  background: #ff9d4d;
  color: #fff;
  box-shadow: 0 4px 14px rgba(255, 157, 77, 0.35);
}

.btn--primary:disabled {
  background: #d4d4d8;
  color: #888;
  box-shadow: none;
  opacity: 1;
}

.btn--primary:not(:disabled):active {
  transform: scale(0.98);
}

.btn--refresh {
  width: 88px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background: #635bff;
  color: #fff;
  font-size: 13px;
  padding: 8px 4px;
}

.btn--refresh__icon {
  font-size: 20px;
  line-height: 1;
}

.btn--refresh:active {
  filter: brightness(0.95);
}
</style>
