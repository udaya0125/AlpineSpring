import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

const brandLogo = '/Images/logo4.png';

export default function Login({ status }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    };

    return (
        <>
            <Head title="Sign in | Hotel Sunlight" />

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
                            Hotel management portal
                        </p>
                        <h1 className="font-serif text-5xl font-semibold leading-tight">
                            Hospitality, illuminated.
                        </h1>
                        <p className="mt-5 max-w-md text-base leading-7 text-slate-200">
                            A calm, clear place to manage guests, rooms, and
                            reservations at Hotel Sunlight.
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
                                Welcome back
                            </p>
                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#102747]">
                                Sign in to your account
                            </h2>
                            <p className="mt-2 text-sm text-slate-500">
                                Enter your details to continue to Hotel Sunlight.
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
                                    isFocused
                                    placeholder="you@example.com"
                                    onChange={(event) => setData('email', event.target.value)}
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="password" value="Password" />
                                <div className="relative mt-1.5">
                                    <TextInput
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        className="block w-full rounded-lg border-slate-300 bg-white px-3 py-2.5 pe-11 text-slate-900 focus:border-[#b18331] focus:ring-[#b18331]"
                                        autoComplete="current-password"
                                        onChange={(event) => setData('password', event.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((visible) => !visible)}
                                        className="absolute inset-y-0 end-0 px-3 text-sm font-medium text-slate-500 transition hover:text-[#102747] focus:outline-none focus:ring-2 focus:ring-[#b18331]"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end">
                                <Link
                                    href={route('password.request')}
                                    className="text-sm font-semibold text-[#a87824] transition hover:text-[#102747] focus:outline-none focus:ring-2 focus:ring-[#b18331] focus:ring-offset-2"
                                >
                                    Forgot your password?
                                </Link>
                            </div>

                            <PrimaryButton
                                className="w-full justify-center rounded-lg !bg-[#102747] py-3 text-sm font-semibold normal-case tracking-normal shadow-lg shadow-[#102747]/20 transition hover:!bg-[#183862] focus:!ring-[#b18331]"
                                disabled={processing}
                            >
                                {processing ? 'Signing in…' : 'Sign in'}
                            </PrimaryButton>
                        </form>
                    </div>
                </section>
            </main>
        </>
    );
}
