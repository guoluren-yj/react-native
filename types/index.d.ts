type Recordable<T = any> = Record<string, T>;

type ToUnion<T extends Record<string, string | number>> = keyof {
  [Prop in keyof T as `${T[Prop]}`]: Prop;
};
