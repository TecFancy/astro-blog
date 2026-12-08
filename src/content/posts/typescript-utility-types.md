---
title: "TypeScript 内置工具类型详解：从 Partial 到 NonNullable"
pubDatetime: 2026-12-08T12:00:00+08:00
description: "Partial、Required、Readonly、Pick、Omit、Record、Exclude、Extract、NonNullable 九个工具类型放在一起讲：怎么用、源码怎么实现、什么时候选哪个。"
tags:
  - "TypeScript"
---

TypeScript 标准库里有一批工具类型，刚接触时容易当成九个互不相关的 API 去背。其实它们背后只有两个机制：**映射类型**（mapped types）和**条件类型**（conditional types）。Partial、Required、Readonly、Pick、Record 属于前者，Exclude、Extract、NonNullable 属于后者，Omit 则是 Pick 和 Exclude 的组合。

这篇把 2021 年写的九篇短笔记合并重写，例子统一用同一个 `User` 类型，最后给一张「什么时候用哪个」的选择表。

## 先定义一个 User

```typescript
type User = {
  name: string;
  age: number;
  gender: string;
};
```

## Partial、Required、Readonly：改的是属性修饰符

这三个都通过映射类型遍历 `keyof T`，差别只在属性后面加什么修饰符。

`Partial<T>` 把所有属性变成可选：

```typescript
type PartialUser = Partial<User>;
// 等价于 { name?: string; age?: number; gender?: string }
```

源码就是给每个属性加 `?`：

```typescript
type Partial<T> = {
  [P in keyof T]?: T[P];
};
```

实际用的是「部分更新」：接口只传要改的字段，不用把整个对象拼全。

`Required<T>` 反过来，把所有可选属性变成必选。注意源码里的 `-?`：

```typescript
type Required<T> = {
  [P in keyof T]-?: T[P];
};
```

`-?` 是移除可选修饰符，不是「加一个必选」。如果原类型里带 `undefined`（比如 `age?: number`），`Required` 之后字段是必填，但读出来的类型仍可能是 `number | undefined`，这一点容易踩。

`Readonly<T>` 加 `readonly`：

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};
```

三个都是**浅层**的：只改第一层属性，嵌套对象不会递归。要让嵌套也生效，得自己写递归的映射类型。

## Pick、Omit、Record：挑字段和造字典

`Pick<T, K>` 从类型里挑几个键：

```typescript
type UserName = Pick<User, "name" | "age">;
// { name: string; age: number }
```

源码用 `K extends keyof T` 约束键必须存在：

```typescript
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};
```

`Omit<T, K>` 是反过来，去掉几个键：

```typescript
type UserWithoutGender = Omit<User, "gender">;
```

它没有独立实现，就是 `Pick` 加 `Exclude`：

```typescript
type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
```

注意 `Omit` 的 `K` 不要求是 `keyof T` 的子集，写错键名不会报错，只会什么都不删。想更严格就用 `Pick`。

`Record<K, T>` 造一个键为 `K`、值统一为 `T` 的对象类型：

```typescript
type UserMap = Record<string, User>;
// 等价于 { [key: string]: User }
```

常见场景是枚举到文案的映射：

```typescript
type Status = "idle" | "loading" | "done";

const statusText: Record<Status, string> = {
  idle: "等待中",
  loading: "加载中",
  done: "完成",
};
```

## Exclude、Extract、NonNullable：对联合类型做过滤

这三个都基于条件类型 `T extends U ? X : Y`，并且对联合类型会**分发**：`T` 是联合类型时，每个成员单独判断，最后把结果并起来。

`Exclude<T, U>` 去掉能赋给 `U` 的成员：

```typescript
type Letters = "a" | "b" | "c";
type WithoutA = Exclude<Letters, "a">; // "b" | "c"

type Mixed = "a" | "b" | (() => void);
type OnlyStrings = Exclude<Mixed, Function>; // "a" | "b"
```

源码：

```typescript
type Exclude<T, U> = T extends U ? never : T;
```

`never` 在联合类型里会被吸收，所以被排除的成员相当于消失。

`Extract<T, U>` 反过来，只留下能赋给 `U` 的成员：

```typescript
type Extract<T, U> = T extends U ? T : never;

type Common = Extract<"a" | "b" | "c", "a" | "f">; // "a"
```

`NonNullable<T>` 是 `Exclude` 的特例，去掉 `null` 和 `undefined`：

```typescript
type NonNullable<T> = T extends null | undefined ? never : T;

type Maybe = string | number | undefined;
type Definite = NonNullable<Maybe>; // string | number
```

实际项目里常用于处理可能为空的查询结果，或者在开启 `strictNullChecks` 后收窄类型。

## 组合起来用

实际项目里很少单独用某一个。比如编辑资料接口只允许改昵称和年龄：

```typescript
type ProfilePatch = Partial<Pick<User, "name" | "age">>;

function updateProfile(patch: ProfilePatch) {
  // 只处理传进来的字段
}
```

再比如从后端返回的对象里去掉前端不展示的字段：

```typescript
type UserView = Omit<User, "gender">;
```

组合的顺序通常是「先选字段，再改修饰符」：`Partial<Pick<...>>` 比 `Pick<Partial<...>>` 更容易读，因为一眼能看出可选的边界在哪。类型嵌套超过两层时，给它起个名字，比在函数签名里堆一长串更好维护。

## 怎么选

- 只改可选性：`Partial` / `Required`
- 只改只读：`Readonly`
- 挑字段 / 删字段：`Pick` / `Omit`
- 键值映射：`Record`
- 过滤联合类型：`Exclude` / `Extract` / `NonNullable`

需要组合时直接套，比如 `Partial<Pick<User, "name" | "age">>` 表示「只允许改姓名和年龄」。但嵌套超过两层就该考虑拆成有名字的类型，或者用现成的工具库，别为了少写几行把类型写成谜语。

（本文合并自 2021 年 6 月的九篇工具类型笔记，例子和说明在合并时重写过。）
