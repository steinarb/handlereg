import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useSwipeable } from 'react-swipeable';
import { useSelector, useDispatch } from 'react-redux';
import {
    useGetOversiktQuery,
    useGetButikkerQuery,
    useGetFavoritterQuery,
    usePostFavorittLeggtilMutation,
} from '../api';
import {
    VELG_FAVORITTBUTIKK,
} from '../actiontypes';

export default function FavoritterLeggTil() {
    const { data: oversikt = {}, isSuccess: oversiktIsSuccess } = useGetOversiktQuery();
    const { brukernavn } = oversikt;
    const { data: butikker = [] } = useGetButikkerQuery();
    const { data: favoritter = [] } = useGetFavoritterQuery(brukernavn, { skip: !oversiktIsSuccess });
    const favorittbutikk = useSelector(state => state.favorittbutikk);
    const [ postFavorittLeggtil ] = usePostFavorittLeggtilMutation();
    const ledigeButikker = butikker.filter(butikk => !favoritter.find(fav => fav.store.storeId === butikk.storeId));
    const [butikknavn, setButikknavn] = useState(ledigeButikker.find(b => b.storeId === favorittbutikk)?.butikknavn ?? '');
    const ingenButikkValgt = favorittbutikk === -1;
    const dispatch = useDispatch();
    const onLeggTilFavorittClicked = async () => {
        await postFavorittLeggtil({ brukernavn, butikk: { storeId: favorittbutikk }}).unwrap();
        dispatch(VELG_FAVORITTBUTIKK(-1));
        setButikknavn('');
    }
    const navigate = useNavigate();
    const swipeHandlers = useSwipeable({
        onSwipedRight: async () => navigate('/favoritter'),
    });

    return (
        <div {...swipeHandlers}>
            <div className="home-menu pure-menu pure-menu-horizontal pure-menu-fixed">
                <a className="pure-menu-heading">Legg til favoritt</a>
                <ul className="pure-menu-list">
                    <li className="pure-menu-item"><Link className="pure-menu-link" to="/favoritter">Opp</Link></li>
                </ul>
            </div>
            <div className="content-wrapper">
                <div>
                    { favoritter.map(f => <div className="favourite" key={'favoritt_' + f.favouriteid}>{f.store.butikknavn}</div>) }
                </div>
                <form className="pure-form pure-form-aligned" onSubmit={ e => { e.preventDefault(); }}>
                    <input
                        list="butikker"
                        id="valgt-butikk"
                        name="valgt-butikk"
                        value={butikknavn}
                        onChange={e => {
                            const valgtButikk = finnButikkFraNavn(e, ledigeButikker);
                            dispatch(VELG_FAVORITTBUTIKK(valgtButikk ? valgtButikk.storeId : -1));
                            setButikknavn(e.target.value);
                        }}
                    />
                    <datalist id="butikker">
                        <option key="-1" value="" />
                        { ledigeButikker.map(b => <option key={b.storeId} value={b.butikknavn} />) }
                    </datalist>
                    <div>
                        <button className="pure-button pure-button-primary" disabled={ingenButikkValgt} onClick={onLeggTilFavorittClicked}>Legg til favoritt</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function finnButikkFraNavn(e, butikker) {
    const butikknavn = e.target.value;
    return butikker.find(b => b.butikknavn === butikknavn);
}
