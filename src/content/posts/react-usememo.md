---
title: "这篇文章帮你解决，带你深入理解React中的useMemo钩子函数"
pubDatetime: 2023-04-09T11:42:00+08:00
modDatetime: 2024-08-15T16:37:46+08:00
description: "useMemo 是 React Hooks 中的一个函数，用于在函数组件中进行性能优化。它可以根据依赖项的变化来决定是否重新计算 memoized 值，从而避免重复计算，提高应用程序的性能和响应速度。"
tags:
  - "React"
---

本文介绍了 React 的 `useMemo` 钩子函数。从基本用法到使用场景，结合示例代码和注意事项等方面深入讲解了 `useMemo` 钩子函数。





<!--more-->





## `useMemo` 的语法和参数



**`useMemo`** 是 React Hooks 中的一个函数，用于在函数组件中进行性能优化。它可以根据依赖项的变化来决定是否重新计算 memoized 值，从而避免重复计算，提高应用程序的性能和响应速度。



**`useMemo`** 的基本语法为：



```jsx

const memoizedValue = useMemo(callback, dependencies);

```



其中，**`callback`** 是一个函数，它返回要 memoize 的值，而 **`dependencies`** 是一个数组，包含了影响 memoized 值的依赖项。



**`useMemo`** 函数接受两个参数：



1. **`callback`** ：一个函数，用于计算和返回 memoized 值。这个函数会在组件渲染时被调用，但只有在依赖项发生变化时才会重新计算 memoized 值。

2. **`dependencies`** ：一个数组，包含了影响 memoized 值的依赖项。当数组中的任意一个依赖项发生变化时，**`callback`** 函数会被重新调用计算 memoized 值。如果依赖项为空数组  **`[]`** ，则表示 memoized 值永远不会发生变化，这样可以避免不必要的重新计算。



**`useMemo`** 函数的返回值是 memoized 值，它是 **`callback`** 函数的返回值。如果依赖项没有发生变化，则 memoized 值会被缓存，否则将重新计算 memoized 值。



需要注意的是，**`useMemo`** 函数并不是用来解决所有性能问题的万能解决方案。只有在需要进行开销过大的计算或渲染操作时，才应该使用 **`useMemo`** 进行性能优化。否则，过度使用 **`useMemo`** 反而会导致代码更加复杂和难以维护。



## `useMemo` 的使用场景



在 React 中，使用 **`useMemo`** 钩子函数可以将一个函数的计算结果进行 memoize，以便在后续的渲染中直接使用缓存值，避免重复计算，从而提高应用程序的性能。下面是一些常见的使用场景：



1. 计算：当需要进行一些昂贵的计算操作时，可以使用 **`useMemo`** 进行缓存，避免每次渲染都重新计算。比如，计算数组中的总和、平均值、最大值、最小值等。

2. 避免重复计算：当一个函数的输出仅在特定的输入下才会发生变化时，可以使用 **`useMemo`** 进行缓存，避免重复计算。比如，使用 **`useMemo`** 缓存某个复杂的表单验证函数，以避免在每次渲染时都重新计算表单验证结果。

3. 减少渲染：当一个组件依赖的数据只有在特定的条件下才会发生变化时，可以使用 **`useMemo`** 进行缓存，避免不必要的渲染。比如，使用 **`useMemo`** 缓存某个过滤函数，以避免在每次渲染时都重新计算过滤结果。

4. 优化性能：当一个组件的渲染速度较慢时，可以使用 **`useMemo`** 进行缓存，优化性能。比如，使用 **`useMemo`** 缓存某个需要大量计算的动态生成的 JSX 代码。



需要注意的是，在使用 **`useMemo`** 进行性能优化时，需要权衡优化带来的收益和代码的复杂度。不要为了追求性能而过度使用  **`useMemo`** ，否则可能会导致代码变得更加复杂和难以维护。



## 代码示例



假设我们有一个组件，需要从后端获取一些数据，并在组件渲染时进行一些复杂的计算。当数据未发生变化时，计算的结果应该是不变的，可以使用 **`useMemo`**

缓存计算结果，避免重复计算。



```jsx

import React, { useState, useEffect, useMemo } from 'react';

import fetchDataFromBackend from './api/fetchDataFromBackend';



function ComplexCalculation({ id }) {

  const [data, setData] = useState(null);



  useEffect(() => {

    async function fetchData() {

      const result = await fetchDataFromBackend(id);

      setData(result);

    }



    fetchData();

  }, [id]);



  const result = useMemo(() => {

    if (!data) {

      return null;

    }



    // 复杂的计算逻辑

    const res = data.someArray.map((item) => {

      // ...

    });



    return res;

  }, [data]);



  return (

    <div>

      {result && (

        <ul>

          {result.map((item, index) => (

            <li key={index}>{item}</li>

          ))}

        </ul>

      )}

    </div>

  );

}

```



在上面的示例中，我们使用 **`useMemo`** 缓存了复杂计算的结果。只有当 **`data`** 发生变化时，**`useMemo`** 才会重新计算缓存的值，避免了不必要的计算，提高了性能。



在 **`useMemo`** 的第一个参数中，我们进行了复杂的计算逻辑，并返回计算结果。在 **`useMemo`** 的第二个参数中，我们使用了 **`data`** 作为依赖项，当 **`data`** 发生变化时，**`useMemo`** 会重新计算缓存的值。



## 注意事项和限制



在使用 **`useMemo`** 钩子函数时，需要注意以下事项和限制：



1. 只有在计算开销过大的函数或避免不必要的渲染时才使用 **`useMemo`** 钩子函数。如果我们不确定是否需要  **`useMemo`** ，最好先不要使用它，以免增加不必要的复杂性。

2. 尽可能缓存简单的原始值，而不是复杂的对象或数组。由于每次渲染都会比较引用类型的值，因此会增加计算量，从而降低性能。如果必须使用对象或数组，一定要确保其不可变性。

3. **`useMemo`** 钩子函数仅适用于单个组件内部。如果需要在多个组件之间共享 memoized 值，可以考虑使用 **`useContext`** 或 Redux 等状态管理库。

4. 不要过度使用 **`useMemo`** 钩子函数，因为这可能会导致代码难以理解和维护。如果我们不确定是否应该使用  **`useMemo`** ，可以先测试应用程序的性能，然后再根据需要进行优化。



## 总结



除了上面的描述外，`useMemo` 还有许多应用场景，通过上面的示例代码就能看出 `useMemo` 强大的威力，有时候还会结合 `useCallback` 一起使用。大家在实际的业务实现中需要权衡优化带来的收益和代码的复杂度，虽然 `useMemo` 能为我们带来性能上的提升，但是要注意，尽量不要过度使用 `useMemo` 钩子函数，以免导致代码难以理解和维护。总之，在通过 `useMemo` 进行性能优化之前要衡量由此带来的收益与成本，不要舍本逐末、为优化而优化。
