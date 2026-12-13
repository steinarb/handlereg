import { useState, useEffect } from 'react';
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
    const [ postNyhandling ] = usePostNyhandlingMutation();
    const butikk = useSelector(state => state.butikk);
    const [butikknavn, setButikknavn] = useState(butikk.butikknavn);
    useEffect(() => {setButikknavn(butikk.butikknavn)}, [butikk]);
    const handletidspunkt = useSelector(state => state.handletidspunkt);
    const belop = useSelector(state => state.belop).toString();

    const { data: butikker = [] } = useGetButikkerQuery();
    const handledato = handletidspunkt.split('T')[0];
    const onRegistrerHandlingClicked = async () => {
        await postNyhandling({ storeId: butikk.storeId, belop, handletidspunkt, username })
    }

    return (
        <form className="pure-form pure-form-aligned" onSubmit={ e => { e.preventDefault(); }}>
            <div className="pure-control-group">
                <label htmlFor="amount">Nytt beløp</label>
                <input id="amount" type="number" pattern="\d+" value={belop} onChange={e => dispatch(BELOP_ENDRE(e.target.value))} />
            </div>
            <div className="pure-control-group">
                <label htmlFor="jobtype">Velg butikk</label>
                <input
                    list="butikker"
                    id="valgt-butikk"
                    name="valgt-butikk"
                    value={butikknavn}
                    onChange={e => {
                        dispatch(velgButikk(finnButikkFraNavn(e, butikker)));
                        setButikknavn(e.target.value);
                    }}/>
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
                    value={handledato}
                    onChange={e => dispatch(DATO_ENDRE(e.target.value))}
                />
            </div>
            <div className="pure-control-group">
                <div>&nbsp;</div>
                <button className="pure-button pure-button-primary" disabled={belop <= 0} onClick={onRegistrerHandlingClicked}>Registrer handling</button>
            </div>
        </form>
    );
}

function finnButikkFraNavn(e, butikker) {
    const butikknavn = e.target.value;
    return butikker.find(b => b.butikknavn === butikknavn);
}
