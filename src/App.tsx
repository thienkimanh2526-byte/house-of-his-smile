import { useEffect, useState } from 'react';
import { GameCanvas } from './ui/GameCanvas';
import { phaserBridge, type CharacterZone, type RoomObjectId } from './game/bridge';

type Screen = 'warning' | 'title' | 'room';

const OBJECT_LABELS: Record<RoomObjectId, { name: string; hint: string }> = {
  window: { name: 'Cửa sổ vòm', hint: 'Mưa đêm rơi lặng lẽ ngoài khung kính lạnh.' },
  clock: { name: 'Đồng hồ treo tường', hint: 'Kim đồng hồ dừng lại ở 3:33.' },
  mirror: { name: 'Gương bầu dục', hint: 'Mặt gương mờ đục như giữ lại ánh nhìn cũ.' },
  bookshelf: { name: 'Tủ sách gỗ tối', hint: 'Những cuốn sách cũ không ghi tên tác giả.' },
  door: { name: 'Cánh cửa gỗ sồi', hint: 'Không có lỗ khóa ở phía bên trong căn phòng.' },
  desk: { name: 'Bàn viết và thư từ', hint: 'Những phong thư chưa gửi được buộc bằng ruy-băng đỏ sẫm.' },
  candle: { name: 'Ngọn nến bạc', hint: 'Ngọn lửa nhỏ hắt bóng dài trên sàn gỗ.' },
  photograph: { name: 'Khung ảnh cũ', hint: 'Một tấm ảnh phai màu đặt trên chiếc bàn nhỏ.' },
};

const ZONE_LABELS: Record<CharacterZone, string> = {
  face: 'Ánh mắt của Lucien khẽ dừng lại trên bạn.',
  necklace: 'Sợi dây chuyền vỏ sò khẽ ánh lên dưới ngọn nến.',
  hand: 'Anh ta giữ nguyên tư thế lặng lẽ.',
  body: 'Lucien đứng giữa căn phòng tối, áo sơ mi đen cài hờ.',
};

export function App() {
  const [screen, setScreen] = useState<Screen>('warning');
  const [lastInteraction, setLastInteraction] = useState<string>(
    'Chạm vào một đồ vật trong phòng hoặc vào nhân vật để kiểm tra tương tác.'
  );
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const offObj = phaserBridge.fromPhaser.on('objectClicked', (id) => {
      const info = OBJECT_LABELS[id];
      setLastInteraction(`${info.name} — ${info.hint}`);
    });
    const offChar = phaserBridge.fromPhaser.on('characterClicked', (zone) => {
      setLastInteraction(ZONE_LABELS[zone]);
    });
    const offReady = phaserBridge.fromPhaser.on('sceneReady', () => {
      setSceneReady(true);
    });
    return () => {
      offObj();
      offChar();
      offReady();
    };
  }, []);

  if (screen === 'warning') {
    return (
      <main className="h-full w-full flex items-center justify-center bg-ink px-5 py-6 safe-top safe-bottom">
        <section className="max-w-md w-full bg-charcoal border border-burgundy/60 rounded-xl p-6 shadow-2xl space-y-4">
          <p className="text-xs uppercase tracking-widest text-candle">Lưu ý nội dung</p>
          <h1 className="font-serif text-2xl text-bone">THE HOUSE OF HIS SMILE</h1>
          <p className="text-sm text-bone/85 leading-relaxed">
            Đây là tác phẩm giả tưởng thuộc thể loại kinh dị tâm lý và mối quan hệ ám ảnh. Mọi dữ liệu lưu trữ chỉ nằm trên trình duyệt của bạn.
          </p>
          <p className="text-xs text-ash border-t border-violet/60 pt-3">
            Chế độ mô phỏng nội bộ — không dùng AI · Bản dựng kiểm tra hạ tầng — Giai đoạn A
          </p>
          <button
            type="button"
            onClick={() => setScreen('title')}
            className="w-full py-3 px-4 rounded-lg bg-burgundy hover:bg-burgundy-light text-bone font-medium transition-colors"
          >
            Tôi hiểu và muốn tiếp tục
          </button>
        </section>
      </main>
    );
  }

  if (screen === 'title') {
    return (
      <main className="h-full w-full flex items-center justify-center bg-ink relative px-5 py-6 safe-top safe-bottom">
        <div className="absolute inset-0 gothic-vignette pointer-events-none" />
        <section className="relative z-10 max-w-md w-full bg-charcoal/90 border border-violet-light/50 rounded-xl p-7 text-center space-y-5 shadow-2xl">
          <div className="space-y-1">
            <p className="text-xs tracking-widest uppercase text-ash">Ngôi Nhà Của Nụ Cười Ấy</p>
            <h1 className="font-serif text-3xl text-bone tracking-wide">THE HOUSE OF HIS SMILE</h1>
          </div>
          <div className="space-y-1 text-xs text-candle">
            <p>Bản dựng kiểm tra hạ tầng — Giai đoạn A</p>
            <p className="text-ash">Chế độ mô phỏng nội bộ — không dùng AI</p>
          </div>
          <button
            type="button"
            onClick={() => setScreen('room')}
            className="w-full py-3.5 px-5 rounded-lg bg-burgundy hover:bg-burgundy-light text-bone font-medium tracking-wide transition-colors"
          >
            Vào căn phòng
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="h-full w-full bg-ink flex flex-col items-center justify-between safe-top safe-bottom">
      <header className="w-full max-w-[440px] px-4 py-2 flex items-center justify-between border-b border-violet/50 bg-charcoal/80 text-xs">
        <span className="font-serif text-sm text-bone tracking-wide">THE HOUSE OF HIS SMILE</span>
        <span className="text-ash">Chế độ mô phỏng nội bộ — không dùng AI</span>
      </header>

      <div className="relative flex-1 w-full max-w-[440px] min-h-0 flex items-center justify-center">
        <GameCanvas />
        {!sceneReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/80 text-xs text-ash pointer-events-none">
            Đang dựng căn phòng...
          </div>
        )}
      </div>

      <footer className="w-full max-w-[440px] px-4 py-3 border-t border-burgundy/50 bg-charcoal/95 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-candle">
          <span>Bản dựng kiểm tra hạ tầng — Giai đoạn A</span>
          <button
            type="button"
            onClick={() => setScreen('title')}
            className="text-ash hover:text-bone underline"
          >
            Màn hình chính
          </button>
        </div>
        <p className="text-sm text-bone leading-snug min-h-[2.5rem]">{lastInteraction}</p>
      </footer>
    </main>
  );
}
