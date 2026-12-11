export type RoomObjectId =
  | 'window'
  | 'clock'
  | 'mirror'
  | 'bookshelf'
  | 'door'
  | 'desk'
  | 'candle'
  | 'photograph';

export type CharacterZone = 'face' | 'hand' | 'necklace' | 'body';

export type CharacterExpression =
  | 'neutral'
  | 'smile'
  | 'tender'
  | 'cold'
  | 'hurt'
  | 'unsettling'
  | 'thoughtful'
  | 'surprised';

export type CharacterActivityId =
  | 'reading'
  | 'writing'
  | 'window'
  | 'organizing'
  | 'revisiting_memory'
  | 'waiting'
  | 'sleeping'
  | 'thinking'
  | 'exploring';

export interface EnvBridgeState {
  rain?: number;
  candle?: number;
  clockStopped?: boolean;
  mirrorCracked?: boolean;
  photoFaceDown?: boolean;
}

export interface ObjectsBridgeState {
  available?: Partial<Record<RoomObjectId, boolean>>;
}

export type BridgeToPhaserEvents = {
  expression: CharacterExpression;
  gesture: string;
  env: EnvBridgeState;
  activity: CharacterActivityId;
  inputLocked: boolean;
  objectsState: ObjectsBridgeState;
};

export type BridgeFromPhaserEvents = {
  objectClicked: RoomObjectId;
  characterClicked: CharacterZone;
  rapidTaps: number;
  sceneReady: true;
};

type Listener<T> = (payload: T) => void;

class TypedChannel<TMap extends Record<string, unknown>> {
  private listeners = new Map<keyof TMap, Set<Listener<never>>>();

  on<K extends keyof TMap>(event: K, fn: Listener<TMap[K]>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(fn as Listener<never>);
    return () => {
      set?.delete(fn as Listener<never>);
    };
  }

  emit<K extends keyof TMap>(event: K, payload: TMap[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach((fn) => {
      (fn as Listener<TMap[K]>)(payload);
    });
  }
}

export const phaserBridge = {
  toPhaser: new TypedChannel<BridgeToPhaserEvents>(),
  fromPhaser: new TypedChannel<BridgeFromPhaserEvents>(),
};
