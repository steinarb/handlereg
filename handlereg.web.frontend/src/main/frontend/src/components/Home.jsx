import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { useSwipeable } from 'react-swipeable';
import {
    useGetOversiktQuery,
    useGetHandlingerInfiniteQuery,
} from '../api';
import {
    LOCATION_CHANGE,
} from '../actiontypes';
import NyHandlingForm from './NyHandlingForm';
import Kvittering from './Kvittering';
import ChevronRight from './bootstrap/ChevronRight';


export default function Home() {
    const { data: oversikt = {}, isSuccess: oversiktIsSuccess } = useGetOversiktQuery();
    const { data: handlinger, isSuccess: handlingerIsSuccess, fetchNextPage } = useGetHandlingerInfiniteQuery(oversikt.accountid, { skip: !oversiktIsSuccess });
    const dispatch = useDispatch();
    const location = useLocation();
    useEffect(() => {dispatch(LOCATION_CHANGE(location))}, [dispatch, location]);
    const onNextPageClicked = async () => fetchNextPage();
    const navigate = useNavigate();
    const swipeHandlers = useSwipeable({
        onSwipedUp: async () => fetchNextPage(),
        onSwipedLeft: async () => navigate('/hurtigregistrering'),
    });

    return (
        <div {...swipeHandlers}>
            <div className="home-menu pure-menu pure-menu-horizontal pure-menu-fixed">
                <a className="pure-menu-heading">Matregnskap</a>
                <ul className="pure-menu-list">
                    <li className="pure-menu-item"><Link className="pure-menu-link" to="/hurtigregistrering">Hurtig</Link></li>
                    <li className="pure-menu-item"><a className="pure-menu-link" href="../..">Opp</a></li>
                </ul>
            </div>
            <div className="content-wrapper navigation-link-list">
                <Link className="pure-button" to="/statistikk">Statistikk <ChevronRight/></Link>
                <Link className="pure-button" to="/leggetilendreslette">Legge til/Endre/Slette <ChevronRight/></Link>
                <div className="stickyTop">
                    <NyHandlingForm username={oversikt.brukernavn} />
                    <Kvittering/>
                    <p>Dine siste innkjøp, er:</p>
                </div>
                <div>
                    <table className="pure-table pure-table-bordered">
                        <thead>
                            <tr>
                                <th>Dato</th>
                                <th>Beløp</th>
                                <th>Butikk</th>
                            </tr>
                        </thead>
                        <tbody>
                            {handlingerIsSuccess && handlinger.pages.map((page) => page.map((handling) =>
                                <tr key={handling.transactionId}>
                                    <td>{new Date(handling.handletidspunkt < 100000000000 ? handling.handletidspunkt * 1000 : handling.handletidspunkt).toISOString().split('T')[0]}</td>
                                    <td>{handling.belop}</td>
                                    <td>{handling.butikk}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div>
                    <button onClick={onNextPageClicked}>Neste</button>
                </div>
            </div>
        </div>
    );
}
