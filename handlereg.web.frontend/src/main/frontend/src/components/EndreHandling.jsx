import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { useSwipeable } from 'react-swipeable';
import {
    useGetHandlingeralleInfiniteQuery,
} from '../api';
import { velgHandling } from '../reducers/valgtHandlingSlice';
import ChevronRight from './bootstrap/ChevronRight';
import EndreHandlingForm from './EndreHandlingForm';

export default function EndreHandling() {
    const { data: handlinger, isSuccess: handlingerIsSuccess, fetchNextPage } = useGetHandlingeralleInfiniteQuery();
    const dispatch = useDispatch();
    const onNextPageClicked = async () => fetchNextPage();
    const swipeHandlers = useSwipeable({
        onSwipedUp: async () => fetchNextPage(),
    });

    return (
        <div {...swipeHandlers}>
            <div className="home-menu pure-menu pure-menu-horizontal pure-menu-fixed">
                <a className="pure-menu-heading">Endre handling</a>
                <ul className="pure-menu-list">
                    <li className="pure-menu-item"><Link className="pure-menu-link" to="/leggetilendreslette">Opp</Link></li>
                </ul>
            </div>
            <div className="content-wrapper navigation-link-list">
                <Link className="pure-button" to="/statistikk">Statistikk <ChevronRight/></Link>
                <Link className="pure-button" to="/leggetilendreslette">Legge til/Endre/Slette <ChevronRight/></Link>
                <div className="stickyTop">
                    <EndreHandlingForm />
                </div>
                 <p>Siste innkjøp, er:</p>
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
                                <tr key={handling.transactionId} onClick={() => dispatch(velgHandling(handling.transactionId))}>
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
