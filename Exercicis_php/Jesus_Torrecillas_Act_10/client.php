<?php

class Client
{
    /**
     * Constructor del client.
     */
    public function __construct(
        private string $nom,
        private string $cognoms,
        private string $correu,
        private string $telefon = '',
        private string $poblacio = ''
    ) {
    }

    /**
     * Retorna el nom del client.
     *
     * @return string Nom
     */
    public function getNom(): string
    {
        return $this->nom;
    }

    /**
     * Retorna els cognoms del client.
     *
     * @return string Cognoms
     */
    public function getCognoms(): string
    {
        return $this->cognoms;
    }

    /**
     * Retorna el correu del client.
     *
     * @return string Correu
     */
    public function getCorreu(): string
    {
        return $this->correu;
    }

    /**
     * Retorna el telèfon del client.
     *
     * @return string Telèfon
     */
    public function getTelefon(): string
    {
        return $this->telefon;
    }

    /**
     * Retorna la població del client.
     *
     * @return string Població
     */
    public function getPoblacio(): string
    {
        return $this->poblacio;
    }

    /**
     * El nom i els cognoms, junts.
     *
     * @return string Nom complet
     */
    public function nomComplet(): string
    {
        return $this->nom . ' ' . $this->cognoms;
    }

    /**
     * Retorna les inicials en majúscules.
     *
     * @return string Inicials
     */
    public function inicials(): string
    {
        $i1 = mb_substr($this->nom, 0, 1);
        $i2 = mb_substr($this->cognoms, 0, 1);

        return mb_strtoupper($i1 . $i2);
    }

    /**
     * Comprova si el client té telèfon.
     *
     * @return bool Si té telèfon
     */
    public function teTelefon(): bool
    {
        return $this->telefon !== '';
    }

    /**
     * Converteix l'objecte en un array associatiu.
     *
     * @return array Dades del client
     */
    public function toArray(): array
    {
        return [
            'nom' => $this->nom,
            'cognoms' => $this->cognoms,
            'correu' => $this->correu,
            'telefon' => $this->telefon,
            'poblacio' => $this->poblacio,
        ];
    }

    /**
     * Crea un objecte Client a partir d'un array.
     *
     * @param array $dades Dades del client
     * @return self Objecte Client
     */
    public static function desDeArray(array $dades): self
    {
        return new self(
            $dades['nom'] ?? '',
            $dades['cognoms'] ?? '',
            $dades['correu'] ?? '',
            $dades['telefon'] ?? '',
            $dades['poblacio'] ?? ''
        );
    }
}