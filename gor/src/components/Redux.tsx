import { useAppDispatch, useAppSelector } from '../store/hooks'
import { increment, decrement, incrementByAmount, reset,roobio } from '../store/slices/counterSlice'

const Redux = () => {
    const count = useAppSelector((state) => state.counter.value)
    const dispatch = useAppDispatch()

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>Redux Counter Example</h2>
            <div style={{ fontSize: '24px', margin: '20px 0' }}>
                Count: <strong>{count}</strong>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>

                <button onClick={() => dispatch(decrement())}>Decrement</button>
                <button onClick={() => dispatch(roobio(2))}>Roobio</button>
                <button onClick={() => dispatch(increment())}>Increment</button>
                <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
                <button onClick={() => dispatch(reset())}>Reset</button>
            </div>
        </div>
    )
}

export default Redux
