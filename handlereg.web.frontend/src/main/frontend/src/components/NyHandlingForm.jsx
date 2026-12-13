import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import {
    useGetButikkerQuery,
    usePostNyhandlingMutation,
} from '../api';
import {
    BELOP_ENDRE,
    DATO_ENDRE,
} from '../actiontypes';
import { velgButikk } from '../reducers/butikkSlice';

export default function EndreHandlingForm({ username }) {
    const dispatch = useDispatch();
    const [ postNyhandling, { isLoading: isSubmitting } ] = usePostNyhandlingMutation();
    const butikk = useSelector(state => state.butikk);
    const handletidspunkt = useSelector(state => state.handletidspunkt);
    const belop = useSelector(state => state.belop);

    const { data: butikker = [] } = useGetButikkerQuery();
    const handledato = handletidspunkt.split('T')[0];

    const {
        register,
        handleSubmit,
        formState: { isValid },
    } = useForm({
        mode: 'onChange',
        values: {
            belop: belop || '',
            butikknavn: butikk?.butikknavn ?? '',
            handledato: handledato,
        },
    });

    const onSubmit = async () => {
        await postNyhandling({ storeId: butikk.storeId, belop, handletidspunkt, username })
    }

    return (
        <form className="pure-form pure-form-aligned" onSubmit={handleSubmit(onSubmit)}>
            <div className="pure-control-group">
                <label htmlFor="amount">Nytt beløp</label>
                <input id="amount" type="number" step="0.01" {...register('belop', {
                    required: true,
                    valueAsNumber: true,
                    min: 0.01,
                    onChange: e => dispatch(BELOP_ENDRE(e.target.value)),
                })} />
            </div>
            <div className="pure-control-group">
                <label htmlFor="jobtype">Velg butikk</label>
                <input
                    list="butikker"
                    id="valgt-butikk"
                    {...register('butikknavn', {
                        required: true,
                        validate: value => butikker.some(b => b.butikknavn === value),
                        onChange: e => dispatch(velgButikk(finnButikkFraNavn(e, butikker) ?? { butikknavn: e.target.value })),
                    })}/>
                <datalist id="butikker">
                    <option key="-1" value="" />
                    {butikker.map(b => <option key={b.storeId} value={b.butikknavn}/>)}
                </datalist>
            </div>
            <div className="pure-control-group">
                <label htmlFor="date">Dato</label>
                <input
                    id="date"
                    type="date"
                    {...register('handledato', {
                        required: true,
                        onChange: e => dispatch(DATO_ENDRE(e.target.value)),
                    })}
                />
            </div>
            <div className="pure-control-group">
                <div>&nbsp;</div>
                <button className="pure-button pure-button-primary" disabled={!isValid || isSubmitting}>Registrer handling</button>
            </div>
        </form>
    );
}

function finnButikkFraNavn(e, butikker) {
    const butikknavn = e.target.value;
    return butikker.find(b => b.butikknavn === butikknavn);
}
