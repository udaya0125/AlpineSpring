import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

const brandLogo = '/Images/logo4.png';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <>
            <Head title="Forgot password | Hotel Sunlight" />

            <main className="min-h-screen bg-[#fbfaf7] lg:grid lg:grid-cols-2">
                <section className="relative hidden overflow-hidden bg-[#102747] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute -right-32 -top-32 h-[31rem] w-[31rem] rounded-full border-[42px] border-[#c79b45]/20" />
                    <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#c79b45]/10" />

                    <img
                        src={brandLogo}
                        alt="Hotel Sunlight Pvt. Ltd."
                        className="relative w-52 rounded-lg bg-white px-4 py-3 shadow-2xl shadow-black/20"
                    />

                    <div className="relative max-w-lg">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#e0bd71]">
                            Account recovery
                        </p>
                        <h1 className="font-serif text-5xl font-semibold leading-tight">
                            We’ll help you get back in.
                        </h1>
                        <p className="mt-5 max-w-md text-base leading-7 text-slate-200">
                            Request a secure password reset link and return to
                            managing Hotel Sunlight with confidence.
                        </p>
                    </div>

                    <p className="relative text-sm text-slate-300">
                        © {new Date().getFullYear()} Hotel Sunlight Pvt. Ltd.
                    </p>
                </section>

                <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-10">
                    <div className="w-full max-w-md">
                        <div className="mb-10 lg:hidden">
                            <img
                                src={brandLogo}
                                alt="Hotel Sunlight Pvt. Ltd."
                                className="mx-auto w-56"
                            />
                        </div>

                        <div className="mb-8">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b18331]">
                                Password recovery
                            </p>
                            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#102747]">
                                Forgot your password?
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Enter the email linked to your account and we’ll
                                send you a password reset link.
                            </p>
                        </div>

                        {status && (
                            <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <InputLabel htmlFor="email" value="Email address" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1.5 block w-full rounded-lg border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-[#b18331] focus:ring-[#b18331]"
                                    autoComplete="username"
                                    placeholder="you@example.com"
                                    isFocused
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <PrimaryButton
                                className="w-full justify-center rounded-lg !bg-[#102747] py-3 text-sm font-semibold normal-case tracking-normal shadow-lg shadow-[#102747]/20 transition hover:!bg-[#183862] focus:!ring-[#b18331]"
                                disabled={processing}
                            >
                                {processing ? 'Sending link…' : 'Email reset link'}
                            </PrimaryButton>

                            <p className="text-center text-sm text-slate-500">
                                Remembered your password?{' '}
                                <Link
                                    href={route('login')}
                                    className="font-semibold text-[#a87824] transition hover:text-[#102747] focus:outline-none focus:ring-2 focus:ring-[#b18331]"
                                >
                                    Back to sign in
                                </Link>
                            </p>
                        </form>
                    </div>
                </section>
            </main>
        </>
    );
}
