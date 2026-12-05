import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import {
  useGetHandlingQuery,
  useGetAccountsQuery,
  useGetButikkerQuery,
  usePutHandlingMutation,
} from '../api';

const EMPTY_HANDLING = {
  transactionId: '',
  accountId: '',
  belop: '',
  storeId: '',
  handletidspunkt: null,
};

export default function EndreHandlingForm() {
  const valgtHandling = useSelector((state) => state.valgtHandling);

  const {
    data: handling,
    isLoading: isLoadingHandling,
    isError: isHandlingError,
  } = useGetHandlingQuery(valgtHandling, {
      skip: !valgtHandling,
      selectFromResult: (result) => ({
          ...result,
          data: valgtHandling && result.data ? result.data : EMPTY_HANDLING,
      }),
  });

  const {
    data: accounts = [],
    isLoading: isLoadingAccounts,
    isError: isAccountsError,
  } = useGetAccountsQuery();

  const {
    data: butikker = [],
    isLoading: isLoadingStores,
    isError: isStoresError,
  } = useGetButikkerQuery();

  const [putHandling, { isLoading: isSubmitting, isError: isSubmitError }] =
    usePutHandlingMutation();

  const handletidspunktAsIsoString = handling?.handletidspunkt
    ? new Date(
        handling.handletidspunkt < 100000000000
          ? handling.handletidspunkt * 1000
          : handling.handletidspunkt
      ).toISOString()
    : null;

  const handletidspunktDate = handletidspunktAsIsoString ? handletidspunktAsIsoString.split('T')[0] : null;
  const handletidspunktTime = handletidspunktAsIsoString ? handletidspunktAsIsoString.split('T')[1] : null;

  const initialButikknavn = butikker.find((b) => b.storeId === handling?.storeId)?.butikknavn ?? '';

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
  } = useForm({
    mode: 'onChange',
    values: {
      transactionId: valgtHandling ? Number(valgtHandling) : '',
      accountId: handling?.accountId ?? '',
      belop: handling?.belop ?? '',
      butikknavn: initialButikknavn,
      handletidspunkt: handletidspunktDate ?? '',
    },
  });

  const onSubmit = async (data) => {
    const valgtButikk = butikker.find((b) => b.butikknavn === data.butikknavn);
    if (!valgtButikk) return;

    const transactionId = Number(data.transactionId);
    const body = {
      transactionId,
      accountId: Number(data.accountId),
      belop: Number(data.belop),
      storeId: Number(valgtButikk.storeId),
      handletidspunkt:
        data.handletidspunkt && handletidspunktTime
          ? `${data.handletidspunkt}T${handletidspunktTime}`
          : data.handletidspunkt || null,
    };

    try {
      await putHandling({ transactionId, body }).unwrap();
    } catch (err) {
      console.error('Feil ved lagring:', err);
    }
  };

  if (isLoadingHandling) {
    return <p>Laster handling...</p>;
  }

  if (isHandlingError) {
    return <p>Kunne ikke laste handling.</p>;
  }

  return (
    <form className="pure-form pure-form-aligned" onSubmit={handleSubmit(onSubmit)}>
      <input
        type="hidden"
        {...register('transactionId', { valueAsNumber: true })}
      />

      <div className="pure-control-group">
        <label htmlFor="accountId">Velg konto</label>
        <select
          id="accountId"
          disabled={isLoadingAccounts || isAccountsError}
          {...register('accountId', {
            required: 'Velg en konto',
            valueAsNumber: true,
          })}
        >
          {isLoadingAccounts && <option value="">Laster kontoer...</option>}
          {isAccountsError && <option value="">Kunne ikke laste kontoer</option>}
          {!isLoadingAccounts && !isAccountsError && (
            <>
              <option value=""></option>
              {accounts.map((account) => (
                <option key={account.accountId} value={account.accountId}>
                  {account.user
                    ? `${account.user.firstname} ${account.user.lastname} (${account.user.username})`
                    : `Konto ${account.accountId}`}
                </option>
              ))}
            </>
          )}
        </select>
        {errors.accountId && (
          <span className="pure-form-message-inline">{errors.accountId.message}</span>
        )}
      </div>

      <div className="pure-control-group">
        <label htmlFor="belop">Beløp</label>
        <input
          id="belop"
          type="number"
          step="0.01"
          placeholder="0.00"
          {...register('belop', {
            required: 'Beløp kreves',
            valueAsNumber: true,
          })}
        />
        {errors.belop && (
          <span className="pure-form-message-inline">{errors.belop.message}</span>
        )}
      </div>

      <div className="pure-control-group">
        <label htmlFor="valgt-butikk">Velg butikk</label>
        <input
          list="butikker"
          id="valgt-butikk"
          disabled={isLoadingStores || isStoresError}
          placeholder={
            isLoadingStores
              ? 'Laster butikker...'
              : isStoresError
              ? 'Kunne ikke laste butikker'
              : ''
          }
          {...register('butikknavn', {
            required: 'Velg en butikk',
            validate: (value) =>
              butikker.some((b) => b.butikknavn === value) || 'Ugyldig butikk',
          })}
        />
        <datalist id="butikker">
          <option key="-1" value="" />
          {butikker.map((b) => (
            <option key={b.storeId} value={b.butikknavn} />
          ))}
        </datalist>
        {errors.butikknavn && (
          <span className="pure-form-message-inline">{errors.butikknavn.message}</span>
        )}
      </div>

      <div className="pure-control-group">
        <label htmlFor="handletidspunkt">Dato</label>
        <input
          id="handletidspunkt"
          type="date"
          {...register('handletidspunkt', { required: 'Dato er nødvendig' })}
        />
        {errors.handletidspunkt && (
          <span className="pure-form-message-inline">{errors.handletidspunkt.message}</span>
        )}
      </div>

      {isSubmitError && (
        <div className="pure-control-group">
          <div>&nbsp;</div>
          <span>Kunne ikke lagre endringer.</span>
        </div>
      )}

      <div className="pure-control-group">
        <div>&nbsp;</div>
        <button
          type="submit"
          className="pure-button pure-button-primary"
          disabled={
            isLoadingAccounts ||
            isAccountsError ||
            isLoadingStores ||
            isStoresError ||
            isSubmitting ||
            !valgtHandling ||
            !isDirty ||
            !isValid
          }
        >
          {isSubmitting ? 'Lagrer...' : 'Lagre endringer'}
        </button>
      </div>
    </form>
  );
}
