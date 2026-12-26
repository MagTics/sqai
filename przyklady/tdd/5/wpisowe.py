def wpisowe(osoby, materialy):
    if type(osoby) is not int or osoby < 1:
        raise ValueError("Niepoprawna liczba osób")
    cena_jednostkowa = 30 + (10 if materialy else 0)
    return osoby * cena_jednostkowa
